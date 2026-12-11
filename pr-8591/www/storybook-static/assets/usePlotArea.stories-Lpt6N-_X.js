import{R as t}from"./iframe-C7OksGVC.js";import{x as a}from"./RechartsWrapper-F3Ay88qj.js";import{R as p}from"./zIndexSlice-CiL0sSmV.js";import{C as n}from"./ComposedChart-Dh3PEaL8.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BlFBsPlh.js";import{X as l}from"./XAxis-DbDPnEeV.js";import{Y as h}from"./YAxis-BaZJYgV1.js";import{L as c}from"./Legend-CDo0vl_q.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CXkZUbLH.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cg_M-QDm.js";import"./redux-toolkit.esm-B07V3gAV.js";import"./index-RlnYUDMJ.js";import"./index-A1YsO_AI.js";import"./polarAxisSelectors-9ecwrGTV.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-D-PAThIN.js";import"./index-Bd6pWoWy.js";import"./renderedTicksSlice-Cfv_RqJd.js";import"./index-CKJVaGKM.js";import"./fillDefinitions-Bz_5fqfQ.js";import"./CartesianChart-8MxDWDzk.js";import"./chartDataContext-CcfvLoA1.js";import"./CategoricalChart-CYF0DSwS.js";import"./getRadiusAndStrokeWidthFromDot-BzhGp7AM.js";import"./Layer-CYAIr57f.js";import"./Curve-R6XxYHcy.js";import"./types-BVDByU0-.js";import"./step-BCTc_6uh.js";import"./path-BBMZd4YL.js";import"./useAnimationId-sdtlKdnD.js";import"./dataEntryStyles-D3tRXXI2.js";import"./Label-CCs-Gsvr.js";import"./Text-BDYnsBmv.js";import"./ZIndexLayer-Ci1i8Z75.js";import"./ActivePoints-BDspAW0V.js";import"./Dot-NKJpqPVc.js";import"./activeStyles-DGz2MfSk.js";import"./Symbols-BgggDR45.js";import"./symbol-XGrI5WXs.js";import"./ErrorBarContext-D0HGObyK.js";import"./SetGraphicalItem-B-3xM5bo.js";import"./ActiveShapeUtils-CYCA7Czk.js";import"./useEffectiveDataKey-BdM8sPjI.js";import"./CartesianAxis-xzZr3Oug.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
