import{R as t}from"./iframe-CPhXR0mw.js";import{x as a}from"./RechartsWrapper-3IxUmF7R.js";import{R as p}from"./zIndexSlice-rrmPFue3.js";import{C as n}from"./ComposedChart-DN4blQWO.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-TpNhhgSR.js";import{X as l}from"./XAxis-Cn8-lIES.js";import{Y as h}from"./YAxis-BeN_sqzA.js";import{L as c}from"./Legend-BiwxmGFz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-PtR2TwBj.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Cvxg0ey0.js";import"./redux-toolkit.esm-Ds-cwI2_.js";import"./index-Bfd3CYZq.js";import"./index-C_K0GKZD.js";import"./polarAxisSelectors-CavfQdJa.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-w2yrw1Ni.js";import"./index-DcJjDuiQ.js";import"./renderedTicksSlice-BM9HVwKV.js";import"./index-BgS-8WLm.js";import"./fillDefinitions-BhEi-l0F.js";import"./CartesianChart-fpdFf-E-.js";import"./chartDataContext-DYZpCZlP.js";import"./CategoricalChart-BeNh1c6R.js";import"./getRadiusAndStrokeWidthFromDot-DXOefdXB.js";import"./Layer-DSLJUWEE.js";import"./Curve-JsbWhbkE.js";import"./types-XeRmsAYa.js";import"./step-CfscYZ0K.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DyCjx2O9.js";import"./dataEntryStyles-Cb6H9GxL.js";import"./Label-4sZexEiB.js";import"./Text-CQw9mgoQ.js";import"./ZIndexLayer-D12AcUij.js";import"./ActivePoints-C0OQCkuE.js";import"./Dot-m_uTbIti.js";import"./activeStyles-Beq8xxyD.js";import"./Symbols-BUvSzFEp.js";import"./symbol-IJEQXDdy.js";import"./ErrorBarContext-hB8hoZ_h.js";import"./SetGraphicalItem-BHdQiHmu.js";import"./ActiveShapeUtils-wRoVsyBH.js";import"./useEffectiveDataKey-Dghn6CIU.js";import"./CartesianAxis-ool21JhF.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ct=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
