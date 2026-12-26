import{R as t}from"./iframe-DPQ5UBaw.js";import{D as p}from"./RechartsWrapper-CzCS7Yar.js";import{R as a}from"./zIndexSlice-DXCU_Fn3.js";import{C as n}from"./ComposedChart-BNyADgYJ.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-BcYSlDtU.js";import{X as d}from"./XAxis-7j6Laq7S.js";import{Y as h}from"./YAxis-C-tDQwHV.js";import{L as g}from"./Legend-DWRgK3WS.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CVX6tSIP.js";import"./get-DkFe6FfX.js";import"./axisSelectors-CX0fNggw.js";import"./redux-toolkit.esm-DWEqvRBW.js";import"./index-CO5jiiMp.js";import"./index-CqO1eV2R.js";import"./polarAxisSelectors-D5Puj_mL.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-vBNHdrgG.js";import"./index-Ca7flNpj.js";import"./renderedTicksSlice-DQnYPt9i.js";import"./index-3WrUrVsC.js";import"./fillDefinitions-DVQjpH28.js";import"./CartesianChart-BjQoDz29.js";import"./chartDataContext-B7Y5R9Km.js";import"./CategoricalChart-C9_7eLkd.js";import"./once-Cymp7K-m.js";import"./Layer-BlfzndS4.js";import"./Curve-B8LPUIyf.js";import"./types-ULSKGxF_.js";import"./step-2SblPhZ-.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BCiP9tmH.js";import"./useAnimationId-MG0dWfhn.js";import"./dataEntryStyles-CtMjbwbT.js";import"./Label-B4wA1PLO.js";import"./Text-D3_qv3pN.js";import"./ZIndexLayer-8dw-uoz-.js";import"./ActivePoints-ClkDGegY.js";import"./Dot-CHLkp0Qf.js";import"./Symbols-DRob8xUD.js";import"./symbol-D7ICz3LP.js";import"./activeStyles-BF5tCKzr.js";import"./ErrorBarContext-D6Sy0V8G.js";import"./SetGraphicalItem-jL-IIJjM.js";import"./useIsDotOffScreen-Bd5jZSph.js";import"./ActiveShapeUtils-qmj-rC6u.js";import"./useEffectiveDataKey-DXEV7-R-.js";import"./CartesianAxis-BS7OnLnr.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
  name: 'useOffset',
  render: (args: Args) => {
    return <ResponsiveContainer width={args.width} height={args.height}>
        <ComposedChart data={pageData} margin={args.margin}>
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
    }
  }
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,lt as __namedExportsOrder,ct as default};
