import{R as t}from"./iframe-CUSbe4ub.js";import{E as a}from"./RechartsWrapper-Baj-kcT7.js";import{R as p}from"./zIndexSlice-CmOK1ko4.js";import{C as n}from"./ComposedChart-jbsJAa57.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as d}from"./Line-DEwTGCXf.js";import{X as l}from"./XAxis-DEcKYjCp.js";import{Y as h}from"./YAxis-0k1mqaAB.js";import{L as c}from"./Legend-wd8_G05S.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CNeuKUJg.js";import"./get-DkFe6FfX.js";import"./axisSelectors-THeD19Vk.js";import"./redux-toolkit.esm-Cx3BSvZP.js";import"./index-D6pWpHmo.js";import"./index-2Ok4B1y0.js";import"./viewport-EGRatTMn.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-Uo9hPPmG.js";import"./index-CYodIYeE.js";import"./renderedTicksSlice-D2_HoRCa.js";import"./index-DzguIo3E.js";import"./fillDefinitions-c94fQWpS.js";import"./CartesianChart-DtYXhfla.js";import"./chartDataContext-JTrCRj9k.js";import"./CategoricalChart-BQicrq7H.js";import"./once-Cymp7K-m.js";import"./Layer-i2wq7CbD.js";import"./Curve-C-mXbnPL.js";import"./types-Dkq0YXSG.js";import"./step-Dryr6jsZ.js";import"./path-BBMZd4YL.js";import"./zoomAnimationRegistry-CYFkgqBu.js";import"./useAnimationId-U0Eh2UHC.js";import"./dataEntryStyles-CH2Av9ck.js";import"./Label-BYo66Wkp.js";import"./Text-u32TAiX6.js";import"./ZIndexLayer-CsOstTOs.js";import"./ActivePoints-pA97X0W1.js";import"./Dot-BEIqwK89.js";import"./Symbols-x3wmQgkY.js";import"./symbol-Dfs3s4iK.js";import"./activeStyles-CKBp_SfU.js";import"./ErrorBarContext-CdvvzSTr.js";import"./SetGraphicalItem-D_ehySEa.js";import"./useIsDotOffScreen-BsA6VaCc.js";import"./ActiveShapeUtils-okd4JAEZ.js";import"./useEffectiveDataKey-2rKIU0tz.js";import"./CartesianAxis-CEj2rZTo.js";import"./tags-1ets24TJ.js";import"./getTicks-B8mudKBU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ut={title:"API/hooks/usePlotArea",component:a,parameters:{docs:{description:{component:"This story demonstrates the use of the `usePlotArea` hook to read chart plot area dimensions in a responsive container."}}}},e={name:"usePlotAreaExample",render:r=>t.createElement(p,{width:r.width,height:r.height},t.createElement(n,{data:s,margin:r.margin,style:r.style},t.createElement(d,{dataKey:"pv"}),t.createElement(l,{dataKey:"name"}),t.createElement(h,null),t.createElement(c,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120},style:{border:"1px solid #ccc"}}},At=["UsePlotArea"];var o,i,m;e.parameters={...e.parameters,docs:{...(o=e.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
