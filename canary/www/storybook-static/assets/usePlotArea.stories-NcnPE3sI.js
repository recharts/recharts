import{R as t}from"./iframe-CR_mcCfX.js";import{x as a}from"./RechartsWrapper-D3_sYcZy.js";import{R as p}from"./zIndexSlice-Dhwc0Z2w.js";import{C as n}from"./ComposedChart-qTEEY_xq.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-CxPNv4lx.js";import{X as l}from"./XAxis-CFAagNe3.js";import{Y as h}from"./YAxis-C0s_3pLA.js";import{L as c}from"./Legend-C9XhPgaM.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C671DHTY.js";import"./get-cmkoey9f.js";import"./axisSelectors-CcjoELCa.js";import"./redux-toolkit.esm-Chotl_Iu.js";import"./index-DUc49uKa.js";import"./index-CqntDMgy.js";import"./polarAxisSelectors-D60fwHvH.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DU15QziJ.js";import"./index-DqjZ011Z.js";import"./index-DKvRy9jC.js";import"./renderedTicksSlice-DTnkwMNf.js";import"./index-CzVEv2px.js";import"./fillDefinitions-C1lR_GlI.js";import"./CartesianChart-BJLGOx_5.js";import"./chartDataContext-CfQarzpj.js";import"./CategoricalChart-3xpfRX9h.js";import"./getRadiusAndStrokeWidthFromDot-CPJgSP3o.js";import"./Layer-CRIJ0DFL.js";import"./Curve-Bo1E51NU.js";import"./types-CcYFXYXb.js";import"./step-OmlKUwtd.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-BZUQw5PE.js";import"./dataEntryStyles-Dflowiem.js";import"./Label-CJboekBr.js";import"./Text-KuYHcGmU.js";import"./ZIndexLayer-ClKWA6Le.js";import"./ActivePoints-BpKIu6KD.js";import"./Dot-Bx4pNH8-.js";import"./activeStyles-B8X_yZn6.js";import"./useAnimationId-BdxUM0ee.js";import"./Symbols-Bw1GCRX-.js";import"./symbol-7NLt7Jde.js";import"./ErrorBarContext-B7_eABe4.js";import"./SetGraphicalItem-D2joIyjr.js";import"./ActiveShapeUtils-BC7IwFq7.js";import"./useEffectiveDataKey-Ciy6JbEL.js";import"./CartesianAxis-BwLKRNBp.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getUniqPayload-BpXkTL92.js";import"./uniqBy-HPRKW2FK.js";import"./iteratee-B9cWmnpE.js";import"./isArguments-D_mRQkS-.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
