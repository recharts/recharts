import{R as t}from"./iframe-BwQOarCv.js";import{x as a}from"./RechartsWrapper-ZKGx2Be-.js";import{R as p}from"./zIndexSlice-Dw5N3AN7.js";import{C as n}from"./ComposedChart-BAROonzf.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CPROUJhl.js";import{X as l}from"./XAxis-CevTrBW2.js";import{Y as h}from"./YAxis-BDRhKjcO.js";import{L as c}from"./Legend-5a6SYzii.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bx5dLy4a.js";import"./get-cmkoey9f.js";import"./axisSelectors-B1g_DgmO.js";import"./redux-toolkit.esm-Bz3WqsIG.js";import"./index-DZX0PkU2.js";import"./index-CUmGdJzJ.js";import"./polarAxisSelectors-8PpXjLl6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DkR5cJLM.js";import"./index-CiXu6xax.js";import"./index-D2DVivOI.js";import"./renderedTicksSlice-BTCWNy8m.js";import"./index-Dd2SPGDS.js";import"./fillDefinitions-CCfZQ-Oi.js";import"./CartesianChart-B2nouMak.js";import"./chartDataContext-BQ8bDq42.js";import"./CategoricalChart-BcKoAFGB.js";import"./getRadiusAndStrokeWidthFromDot-CfEuORWj.js";import"./Layer-Bfpsqvb2.js";import"./Curve-Bs7t380Q.js";import"./types-B8wmtQCx.js";import"./step-B8gwyJaf.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-DLvt9NOd.js";import"./dataEntryStyles-BjsaDCbp.js";import"./Label-BgdCedIs.js";import"./Text-DlYv3p5K.js";import"./ZIndexLayer-jiKm3yDu.js";import"./ActivePoints-BYZyCHCH.js";import"./Dot-zd0Jd3Ei.js";import"./activeStyles-BHTDgQf2.js";import"./useAnimationId-AEwmDJvP.js";import"./Symbols-BOmJ2-in.js";import"./symbol-D7yRlBom.js";import"./ErrorBarContext-i5NFgtoo.js";import"./SetGraphicalItem-CI9CO3TK.js";import"./ActiveShapeUtils-nFRmjEdz.js";import"./useEffectiveDataKey-D-0QygB5.js";import"./CartesianAxis-CTh8HA1o.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-Bhhtmnqm.js";import"./uniqBy-C2aaBWNz.js";import"./iteratee-CvNH5g4c.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,At as __namedExportsOrder,ut as default};
