import{R as t}from"./iframe-C39XAXSE.js";import{w as p}from"./RechartsWrapper-B9qS9PVQ.js";import{R as a}from"./zIndexSlice-KZTZgzUz.js";import{C as n}from"./ComposedChart-D_t0e0e1.js";import{p as s}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-9fcfIMbt.js";import{X as d}from"./XAxis-DDh-SPN7.js";import{Y as h}from"./YAxis-BmfClZ49.js";import{L as g}from"./Legend-DUngly6z.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D_OHKrjC.js";import"./get-DleaNqK5.js";import"./axisSelectors-BP2sgXgi.js";import"./redux-toolkit.esm-B7gXil2i.js";import"./index-DkdV1SA8.js";import"./index-E67Nn2U5.js";import"./polarAxisSelectors-BVry1cFe.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-C8p-dO9Y.js";import"./index-DkzdllN7.js";import"./renderedTicksSlice-Bals52Nd.js";import"./index-W9EzK7UD.js";import"./fillDefinitions-TbCoCAeC.js";import"./CartesianChart-CPymeKzW.js";import"./chartDataContext-DTofVs67.js";import"./CategoricalChart-DYB4t47V.js";import"./getRadiusAndStrokeWidthFromDot-Cm4aaoUY.js";import"./Layer-CnL6sJpH.js";import"./Curve-BQO4SVRh.js";import"./types-D0t4ShoG.js";import"./step-G2tIeq8g.js";import"./path-BBMZd4YL.js";import"./useAnimationId-DU3K70Kk.js";import"./dataEntryStyles-C31z5gfd.js";import"./Label-DEoliWcL.js";import"./Text-DIiegtv2.js";import"./ZIndexLayer-DbFSY22B.js";import"./ActivePoints-DozOiIqQ.js";import"./Dot-bRJfAdYb.js";import"./activeStyles-CBZf9DuR.js";import"./Symbols-Bw7TzcLW.js";import"./symbol-Bdcw3aZv.js";import"./ErrorBarContext-C6kH1z1i.js";import"./SetGraphicalItem-DsixadOi.js";import"./ActiveShapeUtils-Dh55jj7y.js";import"./useEffectiveDataKey-mgen9lvF.js";import"./CartesianAxis-BNWFL4KL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./tags-DEgQpUev.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";const ht={title:"API/hooks/useOffset",component:p,parameters:{docs:{description:{component:"This story demonstrates the use of the `useOffset` hook to read chart offset in a responsive container."}}}},r={name:"useOffset",render:e=>t.createElement(a,{width:e.width,height:e.height},t.createElement(n,{data:s,margin:e.margin},t.createElement(f,{dataKey:"pv"}),t.createElement(d,{dataKey:"name"}),t.createElement(h,null),t.createElement(g,null))),args:{width:"100%",height:400,margin:{top:30,right:170,bottom:30,left:120}}},gt=["UseOffset"];var o,i,m;r.parameters={...r.parameters,docs:{...(o=r.parameters)==null?void 0:o.docs,source:{originalSource:`{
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
