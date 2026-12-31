import{R as t}from"./iframe-j5n-ak9P.js";import{E as a}from"./RechartsWrapper-Bs5QDBv3.js";import{R as p}from"./zIndexSlice-D2n8CObK.js";import{C as n}from"./ComposedChart-CUYW2mVB.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-KZkdhsjy.js";import{X as l}from"./XAxis-dDi_e2KX.js";import{Y as h}from"./YAxis-BEi4Jyr9.js";import{L as c}from"./Legend-CVcNoFmz.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bvv4D0o9.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Xt7VOpWZ.js";import"./redux-toolkit.esm-CUW6cEsC.js";import"./index-DQcmNSVg.js";import"./index-8XruwyLN.js";import"./viewport-8JQ8Fcij.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-z_Z7oGU5.js";import"./index-DWIrUoCq.js";import"./renderedTicksSlice-DApC_M6d.js";import"./index-D7termeg.js";import"./fillDefinitions-DrfLNtVO.js";import"./CartesianChart-Dop_GBHj.js";import"./chartDataContext-MXTVVFKB.js";import"./CategoricalChart-C74Foe9t.js";import"./once-Cymp7K-m.js";import"./Layer-C5OIJZfB.js";import"./Curve-BHNGQ49Q.js";import"./types-DZYYsXib.js";import"./step-DAb5xyMN.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-B0UNVgVE.js";import"./useAnimationId-dkHgVeLE.js";import"./dataEntryStyles-CkFgg4qA.js";import"./Label-bLvmB8OI.js";import"./Text-CzD7_MoZ.js";import"./ZIndexLayer-DESt4Aik.js";import"./ActivePoints-DDYx1ivQ.js";import"./Dot-Dx_1VoSj.js";import"./Symbols-BFdBgD3x.js";import"./symbol-B5GTFl1l.js";import"./activeStyles-BDmvPcGm.js";import"./ErrorBarContext-BSzVMHeL.js";import"./SetGraphicalItem-C1HkTZ6i.js";import"./useIsDotOffScreen-Skh6yMkX.js";import"./ActiveShapeUtils-5eMEx_FC.js";import"./useEffectiveDataKey-DK_apZri.js";import"./CartesianAxis-BjYXU0ht.js";import"./tags-1ets24TJ.js";import"./getTicks-CsCby9YI.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
