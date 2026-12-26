import{R as t}from"./iframe-BLshPbUe.js";import{D as p}from"./RechartsWrapper-VGui9LlZ.js";import{R as a}from"./zIndexSlice-DBHjarMw.js";import{C as n}from"./ComposedChart-B2MPJo8i.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-DMfY8zVr.js";import{X as d}from"./XAxis-UEiETIgz.js";import{Y as h}from"./YAxis-D_wW-N1d.js";import{L as g}from"./Legend-B3PMWUhe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bw8Rxqew.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./once-Cymp7K-m.js";import"./Layer-DEH8wEnT.js";import"./Curve-C75BX6TU.js";import"./types-BdDtt8Do.js";import"./step-DMsjK38h.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BIesrxGp.js";import"./useAnimationId-rLmIECDz.js";import"./dataEntryStyles-DdGT_MXF.js";import"./Label-BX_3bX4M.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./ActivePoints-Dll_zI2A.js";import"./Dot-BF7i82of.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./activeStyles-R96R_Efz.js";import"./ErrorBarContext-YDAidhSF.js";import"./SetGraphicalItem-DvWpzov6.js";import"./useIsDotOffScreen-COr-prAn.js";import"./ActiveShapeUtils-DJPa055z.js";import"./useEffectiveDataKey-J8un6go4.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ct={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},lt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
