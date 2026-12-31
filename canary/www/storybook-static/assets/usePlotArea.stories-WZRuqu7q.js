import{R as t}from"./iframe-Bow5URDp.js";import{E as a}from"./RechartsWrapper-CxTpru01.js";import{R as p}from"./zIndexSlice-4LtEBL3G.js";import{C as n}from"./ComposedChart-Bx_7FYy5.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-Djsm_MnY.js";import{X as l}from"./XAxis-p52gaetf.js";import{Y as h}from"./YAxis-Bg7UY89T.js";import{L as c}from"./Legend-COxxFSqO.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Opb9jdW2.js";import"./get-DkFe6FfX.js";import"./axisSelectors-GhFqvxCH.js";import"./redux-toolkit.esm-AYy3LSko.js";import"./index-CBRkud_o.js";import"./index-BXc8X2xP.js";import"./viewport-G0s3x76o.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-xLH10JPE.js";import"./index-DrTZG2Lp.js";import"./renderedTicksSlice-DxGJelBB.js";import"./index-BTD9yWSb.js";import"./fillDefinitions-aX1GEwqr.js";import"./CartesianChart-FdqIztZG.js";import"./chartDataContext-kdnKOsIq.js";import"./CategoricalChart-gsKXuRHX.js";import"./once-Cymp7K-m.js";import"./Layer-b_A2lUDj.js";import"./Curve-DI8OE1dR.js";import"./types-B-zyuK0O.js";import"./step-D9p56-6E.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-DNVT_S_f.js";import"./useAnimationId-CiHz7TpG.js";import"./dataEntryStyles-DkRB6ob1.js";import"./Label-iWtLBzh8.js";import"./Text-CQXbbK7g.js";import"./ZIndexLayer-B__Yo06c.js";import"./ActivePoints-Bd906jlr.js";import"./Dot-CkCLzXFD.js";import"./Symbols-D5fAjuXq.js";import"./symbol-CVD5Na8X.js";import"./activeStyles-CL6yLh77.js";import"./ErrorBarContext-CTxNIblY.js";import"./SetGraphicalItem-Dko9zOoL.js";import"./useIsDotOffScreen-DJLqHkt5.js";import"./ActiveShapeUtils-C9DHHh8u.js";import"./useEffectiveDataKey-CMTcyPXo.js";import"./CartesianAxis-COgq7PRg.js";import"./tags-1ets24TJ.js";import"./getTicks-BTRSiWZT.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
