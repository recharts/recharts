import{R as t}from"./iframe-w9uUcoNk.js";import{x as a}from"./RechartsWrapper-I8DBOn1k.js";import{R as p}from"./zIndexSlice-UMGhMU1y.js";import{C as n}from"./ComposedChart-DYvrn4-x.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-C3HL-hTk.js";import{X as l}from"./XAxis-DrqBYEFb.js";import{Y as h}from"./YAxis-3Bp_p2j-.js";import{L as c}from"./Legend-B4GKeMKZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BO6DRmFD.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CrWcjGnA.js";import"./redux-toolkit.esm--0GDSADe.js";import"./index-B4KylwHn.js";import"./index-DRTo_VhI.js";import"./polarAxisSelectors-CCbDytFC.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CY7fEEMt.js";import"./index-DOCQc40c.js";import"./renderedTicksSlice-B_N4tGjj.js";import"./index-CzvtJJxi.js";import"./fillDefinitions-CZ-PqotW.js";import"./CartesianChart-DdhGzr2z.js";import"./chartDataContext-BlBgw-tK.js";import"./CategoricalChart-DFq0i0FX.js";import"./getRadiusAndStrokeWidthFromDot-BxxS9thP.js";import"./Layer-CWCH9YSe.js";import"./Curve-BcloGtXr.js";import"./types-5fzqhFQ4.js";import"./step-TimuL32p.js";import"./path-BBMZd4YL.js";import"./useAnimationId-AW786eAu.js";import"./dataEntryStyles-maROXGfp.js";import"./Label-OnY-iEki.js";import"./Text-DY3fR77E.js";import"./ZIndexLayer-Cf9xMtBD.js";import"./ActivePoints-9_bHzaYp.js";import"./Dot-CvO78gQA.js";import"./activeStyles-DyUPmDkI.js";import"./Symbols-05L-YrEg.js";import"./symbol-D3_668z4.js";import"./ErrorBarContext-DxvRMKO7.js";import"./SetGraphicalItem-BMQyT1Sl.js";import"./ActiveShapeUtils-BsTYqOFc.js";import"./useEffectiveDataKey-UdvR7d2R.js";import"./CartesianAxis-i5K-rFLi.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
