import{R as t}from"./iframe-BA7QVXxN.js";import{x as a}from"./RechartsWrapper-BXkkRg2P.js";import{R as p}from"./zIndexSlice-D7bKUk46.js";import{C as n}from"./ComposedChart-DLjemauP.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CsJ_MigH.js";import{X as l}from"./XAxis-BULU5HBQ.js";import{Y as h}from"./YAxis-Bl6GVANv.js";import{L as c}from"./Legend-D5Q2ZFPA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps--2i8RZVc.js";import"./get-BEUZq02C.js";import"./axisSelectors-DltkTFPT.js";import"./redux-toolkit.esm-afpcqKSV.js";import"./index-BOcqNRJz.js";import"./index-B9FJ5wZc.js";import"./polarAxisSelectors-B8UrhRk2.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-BJE1Y8ue.js";import"./index-D8uoLT-K.js";import"./renderedTicksSlice-CclRmuhF.js";import"./index-CC6ZpizU.js";import"./fillDefinitions-D7jSW3ok.js";import"./CartesianChart-C5w5tOup.js";import"./chartDataContext-BuLZY6ZL.js";import"./CategoricalChart-CpqbXFiQ.js";import"./getRadiusAndStrokeWidthFromDot-C7HJOKF3.js";import"./Layer-_jU1rCNQ.js";import"./Curve-BqxecDZ9.js";import"./types-DnW5PG-1.js";import"./step-Bv2MaE0e.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BE1tZxJY.js";import"./dataEntryStyles-BiGy_yfU.js";import"./Label-DR6-Bkx1.js";import"./Text-DHpvhkL_.js";import"./ZIndexLayer-s2q93Su0.js";import"./ActivePoints-BIT9xbct.js";import"./Dot-Cpls8Ybw.js";import"./activeStyles-DGkfXEZk.js";import"./Symbols-CfVIu7XR.js";import"./symbol-DUkR3_hJ.js";import"./ErrorBarContext-Cx8Yn_fi.js";import"./SetGraphicalItem-DqL0jH5r.js";import"./ActiveShapeUtils-DAFZx3Ui.js";import"./useEffectiveDataKey-Chtbfbi_.js";import"./CartesianAxis-CfEfi_iB.js";import"./eq-CA6iUFeE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
