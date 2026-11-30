import{R as t}from"./iframe-B4yh2FVs.js";import{z as a}from"./RechartsWrapper-DAZ0AKJC.js";import{R as p}from"./zIndexSlice-DPAduVPK.js";import{C as n}from"./ComposedChart-DJe9V403.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-r_Ls25Tr.js";import{X as l}from"./XAxis-DHrzZyZA.js";import{Y as h}from"./YAxis-Cp2tf7lh.js";import{L as c}from"./Legend-C_X7ykxm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DUFt5jwo.js";import"./get-CjriyByo.js";import"./axisSelectors-D1v0TlAL.js";import"./redux-toolkit.esm-C8j-R-QU.js";import"./index-Cju0Bgk5.js";import"./index-CTDQp-o3.js";import"./polarAxisSelectors-Vc_o3rPc.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CbNldee1.js";import"./index-D0qX2dpI.js";import"./index-zz9ICnW3.js";import"./renderedTicksSlice-ByQNEs7U.js";import"./index-WAeiQzN4.js";import"./fillDefinitions-DKzCkUjs.js";import"./CartesianChart-DJw9V3Z_.js";import"./chartDataContext-CnnCxC6r.js";import"./CategoricalChart-CK-fUtCL.js";import"./getRadiusAndStrokeWidthFromDot-2bpdQjDD.js";import"./Layer-B4HJyDhX.js";import"./Curve-DS008VMl.js";import"./types-DN-y5iUS.js";import"./step-BPg95oj7.js";import"./path-BBMZd4YL.js";import"./dataEntryStyles-Ct8xIiWc.js";import"./Label-BXmCYCHN.js";import"./Text-BIIgAYof.js";import"./ZIndexLayer-CSyJzwDR.js";import"./ActivePoints-CFh2V9aS.js";import"./Dot-C4vc7wkh.js";import"./activeStyles-DU539XNG.js";import"./useAnimationId-DERU0F1l.js";import"./Symbols-CZjAFS7h.js";import"./symbol-CEcHBDzR.js";import"./ErrorBarContext-PoHEGpB4.js";import"./SetGraphicalItem-DxF7v8_o.js";import"./ActiveShapeUtils-Baoqfb9F.js";import"./useEffectiveDataKey-CjPbl6iy.js";import"./CartesianAxis-CEqW0X3z.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-AZzsDYE7.js";import"./getUniqPayload-Dpyhhe72.js";import"./uniqBy-63pQvn3y.js";import"./iteratee-ByEXbTZm.js";import"./isArguments-yB-y1yaH.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
