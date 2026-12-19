// The asterisk after an author's name denotes equal contribution.
const publications = [
  {
    id: 'pi',
    topic: 'meta imaging',
    title: 'Learned π Metalens for Wide-Field-of-View Near-Infrared Imaging',
    authors: ['Eunsue Choi*', 'Gyeongtae Kim*', 'Eunji Lee*', 'Seungwoo Yoon', 'Youngmo Jeong', 'Woohyeok Kim', 'Minseok Choi', 'Sunghyun Cho', 'Junsuk Rho', 'Seung-Hwan Baek'],
    venue: 'SIGGRAPH Asia · ACM TOG',
    year: 2026,
    summary: 'Modeling how each nanopillar responds to oblique light lets a metalens with only π phase coverage capture sharp near-infrared images across 100°.',
    links: {
      Paper: 'https://doi.org/10.1145/3842569',
      Project: 'https://eschoi.com/learned-pi-lens/',
      Code: 'https://github.com/ches00/learned-pi-lens'
    },
    bibtex: `@article{choi2026learned,
  title = {Learned {$\\pi$} Metalens for Wide-Field-of-View Near-Infrared Imaging},
  author = {Choi, Eunsue and Kim, Gyeongtae and Lee, Eunji and Yoon, Seungwoo and Jeong, Youngmo and Kim, Woohyeok and Choi, Minseok and Cho, Sunghyun and Rho, Junsuk and Baek, Seung-Hwan},
  journal = {ACM Transactions on Graphics},
  volume = {45},
  number = {6},
  articleno = {230},
  year = {2026},
  doi = {10.1145/3842569}
}`,
    alt: 'A hand holds a tiny metalens beside a scanning electron micrograph of its nanopillars.'
  },
  {
    id: 'bilayer',
    topic: 'meta',
    title: 'Wide-Field-of-View RGB-Achromatic Bilayer Metalens for Compact Imaging Systems',
    authors: ['Eunji Lee*', 'Hyeonsu Heo*', 'Seong-Won Moon*', 'Seungwoo Yoon', 'Dongkyo Oh', 'Seung-Hwan Baek', 'Junsuk Rho'],
    venue: 'Advanced Optical Materials',
    year: 2026,
    summary: 'Two stacked metasurfaces bring red, green and blue light to a common focus while reducing off-axis aberrations across a 30° field of view.',
    links: {
      Paper: 'https://doi.org/10.1002/adom.72066'
    },
    bibtex: `@article{lee2026bilayer,
  title = {Wide-Field-of-View {RGB}-Achromatic Bilayer Metalens for Compact Imaging Systems},
  author = {Lee, Eunji and Heo, Hyeonsu and Moon, Seong-Won and Yoon, Seungwoo and Oh, Dongkyo and Baek, Seung-Hwan and Rho, Junsuk},
  journal = {Advanced Optical Materials},
  year = {2026},
  doi = {10.1002/adom.72066}
}`,
    alt: 'A bilayer metalens images colorful mushrooms alongside ray diagrams of coma and chromatic aberration in a single lens.'
  },
  {
    id: 'deoccluding',
    topic: 'meta imaging',
    title: 'De-occluding Broadband Metalens',
    authors: ['Seungwoo Yoon*', 'Dohyun Kang*', 'Eunsue Choi', 'Sohyun Lee', 'Seoyeon Kim', 'Minho Choi', 'Hyeonsu Heo', 'Dong-Ha Shin', 'Suha Kwak', 'Arka Majumdar', 'Junsuk Rho', 'Seung-Hwan Baek'],
    venue: 'Nature Communications',
    year: 2026,
    summary: 'Our model of depth–wavelength symmetry guides the design of a metalens and spectral filter that suppress nearby obstructions in a single broadband exposure.',
    links: {
      Paper: 'https://www.nature.com/articles/s41467-026-76606-0',
      Project: 'https://puostyoon.github.io/de-occluding-broadband-metalens-project-page/',
      Code: 'https://github.com/puostyoon/de-occluding-broadband-metalens-public',
      Dataset: 'https://drive.google.com/drive/folders/1siNWBBHfKFFi4170p5rpSbTFk9WyrfSp?usp=sharing'
    },
    bibtex: `@article{yoon2026deoccluding,
  title = {De-occluding broadband metalens},
  author = {Yoon, Seungwoo and Kang, Dohyun and Choi, Eunsue and Lee, Sohyun and Kim, Seoyeon and Choi, Minho and Heo, Hyeonsu and Shin, Dong-Ha and Kwak, Suha and Majumdar, Arka and Rho, Junsuk and Baek, Seung-Hwan},
  journal = {Nature Communications},
  volume = {17},
  pages = {9808},
  year = {2026},
  doi = {10.1038/s41467-026-76606-0}
}`,
    alt: 'A metalens and multiband filter suppress dark spots obscuring a distant pickup truck.'
  },
  {
    id: 'tunable',
    topic: 'meta',
    title: 'Actively Tunable Metalens with Varying Fields of View',
    authors: ['Hyeonsu Heo*', 'Minho Choi*', 'Hyunjung Kang*', 'Kwang-Suk Oh*', 'Seungwoo Yoon', 'Young-Ki Kim', 'Seung-Hwan Baek', 'Arka Majumdar', 'Junsuk Rho'],
    venue: 'Nano Letters',
    year: 2026,
    summary: 'Liquid crystals control a polarization-multiplexed metalens to switch between wide and narrow views or scan across three viewing directions without moving parts.',
    links: {
      Paper: 'https://doi.org/10.1021/acs.nanolett.6c00702'
    },
    bibtex: `@article{heo2026tunable,
  title = {Actively Tunable Metalens with Varying Fields of View},
  author = {Heo, Hyeonsu and Choi, Minho and Kang, Hyunjung and Oh, Kwang-Suk and Yoon, Seungwoo and Kim, Young-Ki and Baek, Seung-Hwan and Majumdar, Arka and Rho, Junsuk},
  journal = {Nano Letters},
  volume = {26},
  number = {28},
  pages = {8995--9003},
  year = {2026},
  doi = {10.1021/acs.nanolett.6c00702}
}`,
    alt: 'Two optical layouts illustrate field-of-view switching and scanning with liquid crystals and metasurfaces.'
  },
  {
    id: 'pado',
    topic: 'software',
    title: 'PADO: PyTorch Automatic Differentiable Optics',
    authors: ['Seung-Hwan Baek', 'Dong-Ha Shin', 'Yujin Jeon', 'Seungwoo Yoon', 'Eunsue Choi', 'Gawoon Ban', 'Hyunmo Kang'],
    venue: 'Python library',
    year: 2025,
    summary: 'PADO lets researchers simulate diffraction and polarization at multiple wavelengths and use PyTorch gradients to optimize optical systems.',
    links: {
      Project: 'https://shwbaek.github.io/pado/',
      Code: 'https://github.com/shwbaek/pado'
    },
    bibtex: `@misc{pado2025,
  title = {{PADO}: {PyTorch} Automatic Differentiable Optics},
  author = {Baek, Seung-Hwan and Shin, Dong-Ha and Jeon, Yujin and Yoon, Seung-Woo and Choi, Eunsue and Ban, Gawoon and Kang, Hyunmo},
  year = {2025},
  howpublished = {GitHub repository},
  url = {https://github.com/shwbaek/pado}
}`,
    alt: 'The PADO logo depicts clouds above rows of ocean waves.'
  },
  {
    id: 'ddsl',
    topic: 'imaging',
    title: 'Dense Dispersed Structured Light for Hyperspectral 3D Imaging of Dynamic Scenes',
    authors: ['Suhyun Shin', 'Seungwoo Yoon', 'Ryota Maeda', 'Seung-Hwan Baek'],
    venue: 'CVPR',
    year: 2025,
    summary: 'A diffraction grating disperses projected patterns so that two RGB cameras can recover both depth and spectra in moving scenes at 6.6 frames per second.',
    links: {
      Paper: 'https://openaccess.thecvf.com/content/CVPR2025/papers/Shin_Dense_Dispersed_Structured_Light_for_Hyperspectral_3D_Imaging_of_Dynamic_CVPR_2025_paper.pdf',
      Project: 'https://shshin1210.github.io/DDSL/',
      Code: 'https://github.com/shshin1210/DDSL'
    },
    bibtex: `@inproceedings{shin2025dense,
  title = {Dense Dispersed Structured Light for Hyperspectral {3D} Imaging of Dynamic Scenes},
  author = {Shin, Suhyun and Yoon, Seungwoo and Maeda, Ryota and Baek, Seung-Hwan},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages = {16589--16598},
  year = {2025},
  doi = {10.1109/CVPR52734.2025.01546}
}`,
    alt: 'A projector illuminates a moving bouquet with spectrally dispersed patterns.'
  },
  {
    id: 'mobile',
    topic: 'imaging',
    title: 'Differentiable Mobile Display Photometric Stereo',
    authors: ['Gawoon Ban*', 'Hyeongjun Kim*', 'Seokjun Choi', 'Seungwoo Yoon', 'Seung-Hwan Baek'],
    venue: 'arXiv',
    year: 2025,
    summary: 'A smartphone displays learned patterns and records HDR images with its front camera to reconstruct surface normals under ambient light.',
    links: {
      Paper: 'https://arxiv.org/abs/2502.05055',
      Project: 'https://gawoon-ban.github.io/',
      Code: 'https://github.com/Gawoon-Ban/DMDPS',
      Dataset: 'https://github.com/Gawoon-Ban/DMDPS-dataset'
    },
    bibtex: `@misc{ban2025mobile,
  title = {Differentiable Mobile Display Photometric Stereo},
  author = {Ban, Gawoon and Kim, Hyeongjun and Choi, Seokjun and Yoon, Seungwoo and Baek, Seung-Hwan},
  year = {2025},
  eprint = {2502.05055},
  archivePrefix = {arXiv},
  primaryClass = {cs.CV},
  doi = {10.48550/arXiv.2502.05055},
  url = {https://arxiv.org/abs/2502.05055}
}`,
    alt: 'A phone lights a leaf with different color patterns to reconstruct its surface normal map.'
  },
  {
    id: 'ddps',
    topic: 'imaging',
    title: 'Differentiable Display Photometric Stereo',
    authors: ['Seokjun Choi', 'Seungwoo Yoon', 'Giljoo Nam', 'Seungyong Lee', 'Seung-Hwan Baek'],
    venue: 'CVPR',
    year: 2024,
    summary: 'We learn which patterns a monitor should display to help a polarization camera measure surface normals more accurately.',
    links: {
      Paper: 'https://openaccess.thecvf.com/content/CVPR2024/papers/Choi_Differentiable_Display_Photometric_Stereo_CVPR_2024_paper.pdf',
      Project: 'https://michaelcsj.github.io/DDPS/',
      Video: 'https://www.youtube.com/watch?v=kPPalgkBSww'
    },
    bibtex: `@inproceedings{choi2024differentiable,
  title = {Differentiable Display Photometric Stereo},
  author = {Choi, Seokjun and Yoon, Seungwoo and Nam, Giljoo and Lee, Seungyong and Baek, Seung-Hwan},
  booktitle = {Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR)},
  pages = {11831--11840},
  year = {2024},
  doi = {10.1109/CVPR52733.2024.01124}
}`,
    alt: 'A curved monitor displays a multicolored pattern to illuminate a sculpted bust and flowers.'
  }
];
