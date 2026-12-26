import{R as t}from"./iframe-BLshPbUe.js";import{E as a}from"./RechartsWrapper-VGui9LlZ.js";import{R as p}from"./zIndexSlice-DBHjarMw.js";import{C as n}from"./ComposedChart-B2MPJo8i.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DMfY8zVr.js";import{X as l}from"./XAxis-UEiETIgz.js";import{Y as h}from"./YAxis-D_wW-N1d.js";import{L as c}from"./Legend-B3PMWUhe.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BUxpMbBo.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Bw8Rxqew.js";import"./redux-toolkit.esm-BlE1bh-7.js";import"./index-DAHkcMbD.js";import"./index-7kK9BJ-G.js";import"./polarAxisSelectors-DG7qWJhz.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-CB2lyroi.js";import"./index-BmVAm137.js";import"./renderedTicksSlice-Dk2yr3c4.js";import"./index-CVOaKp7R.js";import"./fillDefinitions-BXs9Z_mN.js";import"./CartesianChart-Bcotk8SQ.js";import"./chartDataContext-j8ZlabqU.js";import"./CategoricalChart-yDMIRz-F.js";import"./once-Cymp7K-m.js";import"./Layer-DEH8wEnT.js";import"./Curve-C75BX6TU.js";import"./types-BdDtt8Do.js";import"./step-DMsjK38h.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-BIesrxGp.js";import"./useAnimationId-rLmIECDz.js";import"./dataEntryStyles-DdGT_MXF.js";import"./Label-BX_3bX4M.js";import"./Text-BEhXQO_G.js";import"./ZIndexLayer-BzIiOppS.js";import"./ActivePoints-Dll_zI2A.js";import"./Dot-BF7i82of.js";import"./Symbols-BMCAUsH5.js";import"./symbol-BUQhU5n2.js";import"./activeStyles-R96R_Efz.js";import"./ErrorBarContext-YDAidhSF.js";import"./SetGraphicalItem-DvWpzov6.js";import"./useIsDotOffScreen-COr-prAn.js";import"./ActiveShapeUtils-DJPa055z.js";import"./useEffectiveDataKey-J8un6go4.js";import"./CartesianAxis-7FgrTZOG.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const gt={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},ut=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=e.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{e as UsePlotArea,ut as __namedExportsOrder,gt as default};
