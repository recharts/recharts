import{R as e}from"./iframe-ssB97VFy.js";import{R as i}from"./zIndexSlice-BkO4yXRr.js";import{C as n}from"./ComposedChart-dXAu67fD.js";import{p as a}from"./Page-Cj8EiXz7.js";import{C as p}from"./CartesianGrid-kwOH49HA.js";import{X as s}from"./XAxis-DXICTPjs.js";import{Y as c}from"./YAxis-pi51liIP.js";import{L as d}from"./Line-0ThHo4IP.js";import{R as g}from"./ReferenceLine-yV12MF50.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DcB6GwQ6.js";import"./get-cmkoey9f.js";import"./redux-toolkit.esm-Ds3ReRGE.js";import"./index-Bsi0CGWt.js";import"./index-Gd4s83dS.js";import"./RechartsWrapper-qpoBbeFm.js";import"./axisSelectors-B0pxib0x.js";import"./polarAxisSelectors-yumvlOGB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-CLxxagxu.js";import"./index-CW4bITkp.js";import"./index-D7LyjAzI.js";import"./renderedTicksSlice-BWDMZWGR.js";import"./index-B0XWVeAJ.js";import"./fillDefinitions-CH-m7UPh.js";import"./CartesianChart-DS-UIAog.js";import"./chartDataContext-C04wYlJL.js";import"./CategoricalChart-Dh8e4vAZ.js";import"./CartesianAxis-GzhIEFj6.js";import"./Layer-D_lzSiMM.js";import"./Text-E0iqMDcP.js";import"./ZIndexLayer-BuQWJSVb.js";import"./Label-qRv1ypnL.js";import"./types-z0NGm46m.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./isBuffer-4us00J3R.js";import"./getRadiusAndStrokeWidthFromDot-m3CWnTkh.js";import"./Curve-DXB4rF10.js";import"./step-C-eDu2Lk.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-C-dun3rJ.js";import"./dataEntryStyles-CVmW7y1P.js";import"./ActivePoints-BFhNfsRA.js";import"./Dot-C26fYuiT.js";import"./activeStyles-QTzZtqU-.js";import"./useAnimationId-70lPX6YO.js";import"./Symbols-D_2zklx5.js";import"./symbol-CQ1aJk3H.js";import"./ErrorBarContext-DKewM9a9.js";import"./SetGraphicalItem-81L1GKna.js";import"./ActiveShapeUtils-7rjTbeaE.js";import"./useEffectiveDataKey-BoqzQC4u.js";import"./CartesianScaleHelper-C9Oze4oB.js";const ge={title:"Examples/cartesian/ReferenceLine/ReferenceLineSegment"},t={render:()=>e.createElement(i,{width:"100%",height:500},e.createElement(n,{data:a,margin:{top:5,right:30,left:20,bottom:5}},e.createElement(p,{strokeDasharray:"3 3"}),e.createElement(s,{dataKey:"name"}),e.createElement(c,{type:"number"}),e.createElement(d,{dataKey:"uv"}),e.createElement(g,{segment:[{x:"Page A",y:0},{x:"Page E",y:1500}]})))},fe=["Segment"];var r,o,m;t.parameters={...t.parameters,docs:{...(r=t.parameters)==null?void 0:r.docs,source:{originalSource:`{
  render: () => {
    return <ResponsiveContainer width="100%" height={500}>
        <ComposedChart data={pageData} margin={{
        top: 5,
        right: 30,
        left: 20,
        bottom: 5
      }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis type="number" />
          <Line dataKey="uv" />
          <ReferenceLine segment={[{
          x: 'Page A',
          y: 0
        }, {
          x: 'Page E',
          y: 1500
        }]} />
        </ComposedChart>
      </ResponsiveContainer>;
  }
}`,...(m=(o=t.parameters)==null?void 0:o.docs)==null?void 0:m.source}}};export{t as Segment,fe as __namedExportsOrder,ge as default};
