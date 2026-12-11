import{R as t}from"./iframe-BruR2BgF.js";import{x as a}from"./RechartsWrapper-B_RWZrDZ.js";import{R as p}from"./zIndexSlice-CA0LK5r9.js";import{C as n}from"./ComposedChart-TD0y7I5L.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DcwZEGeT.js";import{X as l}from"./XAxis-CRUoSPej.js";import{Y as h}from"./YAxis-t7Ww8OTd.js";import{L as c}from"./Legend-oXHdDXFz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BGosBEfX.js";import"./get-DkFe6FfX.js";import"./axisSelectors-DMdyIrfX.js";import"./redux-toolkit.esm-DVAGts0s.js";import"./index-Ce_PpaE8.js";import"./index-DePYXkMI.js";import"./polarAxisSelectors-CoYJaVSJ.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CX1CxPEL.js";import"./index-BFx3_oUP.js";import"./renderedTicksSlice-B7ZYm1TE.js";import"./index-BlQmulsN.js";import"./fillDefinitions-DlUTN5c2.js";import"./CartesianChart-DJHvKHNH.js";import"./chartDataContext-BK_q-vYN.js";import"./CategoricalChart-DohTEfAs.js";import"./getRadiusAndStrokeWidthFromDot-BS9OTozv.js";import"./Layer-b0mqLnmf.js";import"./Curve-hQKGDZMF.js";import"./types-Dmepnu-W.js";import"./step-D6_bt8St.js";import"./path-BBMZd4YL.js";import"./useAnimationId-yakYE91a.js";import"./dataEntryStyles-C9Y2gEcv.js";import"./Label-BK7bFza8.js";import"./Text-D7WJ7Kp4.js";import"./ZIndexLayer-CaMqKB78.js";import"./ActivePoints-DRTs5a8i.js";import"./Dot-BPQjfr43.js";import"./activeStyles-BjtuPLPI.js";import"./Symbols-CSLdT_F5.js";import"./symbol-DdFwJHM5.js";import"./ErrorBarContext-CTTr5Lzm.js";import"./SetGraphicalItem-_Odk-GXd.js";import"./ActiveShapeUtils-Du7CRunc.js";import"./useEffectiveDataKey-CZ_ZhXpt.js";import"./CartesianAxis-Bt7RD8NX.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
