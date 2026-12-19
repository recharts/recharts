import{R as t}from"./iframe-XS4B2g3a.js";import{x as a}from"./RechartsWrapper-ZyHaY6GT.js";import{R as p}from"./zIndexSlice-C4iywRmo.js";import{C as n}from"./ComposedChart-BIMmyGCe.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-BAts3yfj.js";import{X as l}from"./XAxis-DI5iCR6E.js";import{Y as h}from"./YAxis-CehL9gsc.js";import{L as c}from"./Legend-BPL_tYjh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Cd_RTWlE.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bdp0vA1p.js";import"./redux-toolkit.esm-D_-egrGa.js";import"./index-Y9Rhs6rh.js";import"./index-BtgSxlWd.js";import"./polarAxisSelectors-bpLVCk5r.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-8c5WlgpL.js";import"./index-h2bMB0Xn.js";import"./renderedTicksSlice-B7bzkb46.js";import"./index-iJW0u1vq.js";import"./fillDefinitions-BCkgSkxb.js";import"./CartesianChart-CziFnfJ6.js";import"./chartDataContext-wKuF9BEO.js";import"./CategoricalChart-CMqVDopo.js";import"./getMaxDotSize-oQYfiLsA.js";import"./dataEntryStyles-NTIbzpIj.js";import"./Label-eY9KIBG0.js";import"./Text-Jqds_VhH.js";import"./ZIndexLayer-CQ-T75kk.js";import"./Layer-lpzpwqMR.js";import"./Curve-CxtfRtNX.js";import"./types-C0SV9NMN.js";import"./step-BHLmQqSW.js";import"./path-BBMZd4YL.js";import"./useAnimationId-SPTr1Zip.js";import"./ActivePoints-CuCk68SB.js";import"./Dot-Ci2IfaZW.js";import"./Symbols-BxLDHhHW.js";import"./symbol-IVdEWpxK.js";import"./activeStyles-BEIHVCM-.js";import"./ErrorBarContext-BmcUYtrH.js";import"./SetGraphicalItem-DfwV87hQ.js";import"./ActiveShapeUtils-YfgdNiZD.js";import"./useEffectiveDataKey-GetV5F6X.js";import"./CartesianAxis-yib7gb_K.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
