import{R as t}from"./iframe-Cb7Mkq8W.js";import{w as p}from"./RechartsWrapper-BNJd9SbC.js";import{R as a}from"./zIndexSlice-CSdoaVBT.js";import{C as n}from"./ComposedChart-DYXUiVRz.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-DdnJ2sG9.js";import{X as d}from"./XAxis-CV7Ry7OF.js";import{Y as h}from"./YAxis-DHDfeuvu.js";import{L as g}from"./Legend-BH1TJKP0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQUJPKbh.js";import"./get-DkFe6FfX.js";import"./axisSelectors-Ca3xpnbC.js";import"./redux-toolkit.esm-RzOBsbd6.js";import"./index-4ebFy11q.js";import"./index-Df8Cga2D.js";import"./polarAxisSelectors-Dj3lkON6.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-Dl2r2U76.js";import"./index-CzXc9h0Q.js";import"./renderedTicksSlice-f4t3V7lb.js";import"./index-CqVTJMMM.js";import"./fillDefinitions-0_wYJQ-t.js";import"./CartesianChart-Dyz63vFW.js";import"./chartDataContext-BpP08VEj.js";import"./CategoricalChart-MzBhXYoN.js";import"./getRadiusAndStrokeWidthFromDot-DwOJxR9r.js";import"./Layer-DYmH3SPx.js";import"./Curve-DD9n-VC_.js";import"./types-BI3mHa-Q.js";import"./step-Vzv9zZsc.js";import"./path-BBMZd4YL.js";import"./useAnimationId-BYlZf0Xd.js";import"./dataEntryStyles-2SxaZEI8.js";import"./Label-CfSAUQrN.js";import"./Text-BmZlxIld.js";import"./ZIndexLayer-BngsCIi7.js";import"./ActivePoints-DruKoVrz.js";import"./Dot-D_TaEbXM.js";import"./activeStyles-m3BkcTfe.js";import"./Symbols-q9xsgStS.js";import"./symbol-d2D90S5G.js";import"./ErrorBarContext-BgRI_nYC.js";import"./SetGraphicalItem-DbB9wu3p.js";import"./ActiveShapeUtils-CIXaYPh1.js";import"./useEffectiveDataKey-BeRiDmfQ.js";import"./CartesianAxis-BXae1ZIK.js";import"./tags-1ets24TJ.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},gt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
}`,...(m=(i=r.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{r as UseOffset,gt as __namedExportsOrder,ht as default};
