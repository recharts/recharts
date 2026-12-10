import{R as t}from"./iframe-ClcNgFTC.js";import{x as a}from"./RechartsWrapper-Bl6Lkyte.js";import{R as p}from"./zIndexSlice-D233-VNj.js";import{C as n}from"./ComposedChart-DjPDYPxP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Cvg84uc4.js";import{X as l}from"./XAxis-BdgpSgOJ.js";import{Y as h}from"./YAxis-Cb9SiR9o.js";import{L as c}from"./Legend-98iK7EH_.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CKCRfi8N.js";import"./get-DkFe6FfX.js";import"./axisSelectors-zxMaK5W6.js";import"./redux-toolkit.esm-qbKRCG9A.js";import"./index-DvFSo5ex.js";import"./index-BzE-vFwU.js";import"./polarAxisSelectors-BZaznLRW.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CBHX-s7o.js";import"./index-CdbA7dA8.js";import"./renderedTicksSlice-CXmbDB1A.js";import"./index-Dg-K2FGP.js";import"./fillDefinitions-BEWpEGBq.js";import"./CartesianChart-N_KtqU3o.js";import"./chartDataContext-B2QIWOHQ.js";import"./CategoricalChart-C2Cb2kLj.js";import"./getRadiusAndStrokeWidthFromDot-DNsLqDTA.js";import"./Layer-CatI_X8K.js";import"./Curve-D_ZZSaf4.js";import"./types-BVUn1IMf.js";import"./step-BuDUCLZt.js";import"./path-BBMZd4YL.js";import"./useAnimationId-CFCIrllZ.js";import"./dataEntryStyles-BVXJ88qW.js";import"./Label-CXVJS4Fl.js";import"./Text-CDlRKyU_.js";import"./ZIndexLayer-BlhjkUD_.js";import"./ActivePoints-DG4mzg1J.js";import"./Dot-DfgM3xKP.js";import"./activeStyles-BxjK7hs-.js";import"./Symbols-CACwGWvj.js";import"./symbol-CpI2OFMx.js";import"./ErrorBarContext-DcAeh2Hu.js";import"./SetGraphicalItem-ClT7COTO.js";import"./ActiveShapeUtils-JkULlDZa.js";import"./useEffectiveDataKey-BnQ73eu9.js";import"./CartesianAxis-COF5z_t7.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'usePlotAreaExample',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin} style={args.style}>
          <Line dataKey="pv" />
          <XAxis dataKey="name" />
          <YAxis />
          <Legend />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  args: {
    width: '100%',
    height: 400,
    margin: {
      top: 30,
      right: 170,
      bottom: 30,
      left: 120
    },
    style: {
      border: '1px solid #ccc'
    }
  }
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ct as __namedExportsOrder,ht as default};
