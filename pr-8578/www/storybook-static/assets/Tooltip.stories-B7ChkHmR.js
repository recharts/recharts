import{R as r}from"./iframe-BEGKlIO_.js";import{g}from"./utils-ePvtT4un.js";import{T as p}from"./TooltipArgs-Df-PoQrY.js";import{T as a}from"./Tooltip-DoPFa_qB.js";import{R as h}from"./zIndexSlice-BRs4IkVV.js";import{L as c}from"./LineChart-CfCg9dIr.js";import{p as d}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-joCT26ZG.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DIs7JlZ2.js";import"./index-BvSpe8L0.js";import"./resolveDefaultProps-BTGYkn_n.js";import"./get-DkFe6FfX.js";import"./ZIndexLayer-CRbkn2pL.js";import"./redux-toolkit.esm-BEjcD3TO.js";import"./useAnimationId-SA_uEYq1.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./RechartsWrapper-DNGuAdaw.js";import"./axisSelectors-UFlVK4DI.js";import"./polarAxisSelectors-4kSV1V4i.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CSIGRzoE.js";import"./index-PTKrsdJs.js";import"./renderedTicksSlice-B8oYNoSc.js";import"./index-BUOJrhUK.js";import"./fillDefinitions-QaWzbXi4.js";import"./types-BWgV5Wry.js";import"./Curve-CmCi8Ywo.js";import"./step-Cmiw8wbz.js";import"./path-BBMZd4YL.js";import"./Cross-07Lw4SAG.js";import"./Rectangle-B02pouTK.js";import"./util-Dxo8gN5i.js";import"./Sector-XbDObNHc.js";import"./CartesianChart-zpjTkQpD.js";import"./chartDataContext-VsPL56Y4.js";import"./CategoricalChart-BjlcrSl1.js";import"./getRadiusAndStrokeWidthFromDot-DDUTU6hT.js";import"./Layer-ChirSrg-.js";import"./dataEntryStyles-BMvQ898V.js";import"./Label-DFw6j8cP.js";import"./Text-MDDhyRnD.js";import"./ActivePoints-Dh9wk6Ln.js";import"./Dot-BCZGfuJW.js";import"./activeStyles-Dn5-kupk.js";import"./Symbols-AzPmKz60.js";import"./symbol-CXx8TY5v.js";import"./ErrorBarContext-j_jS2hQr.js";import"./SetGraphicalItem-DJYrFsP4.js";import"./ActiveShapeUtils-DfJwJ4E3.js";import"./useEffectiveDataKey-B0joIjHg.js";const fr={argTypes:p,component:a},t={render:s=>{const[n,o]=[600,300];return r.createElement(h,{width:"100%",height:o},r.createElement(c,{width:n,height:o,margin:{top:20,right:20,bottom:20,left:20},data:d},r.createElement(f,{dataKey:"uv"}),r.createElement(a,{...s})))},args:{...g(p),trigger:"hover",shared:!1,useTranslate3d:!1}},lr=["API"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
  render: (args: Args) => {
    const [surfaceWidth, surfaceHeight] = [600, 300];
    return <ResponsiveContainer width="100%" height={surfaceHeight}>
        <LineChart width={surfaceWidth} height={surfaceHeight} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }} data={pageData}>
          <Line dataKey="uv" />
          {/* The target component */}
          <Tooltip {...args} />
        </LineChart>
      </ResponsiveContainer>;
  },
  args: {
    ...getStoryArgsFromArgsTypesObject(TooltipArgs),
    trigger: 'hover',
    shared: false,
    useTranslate3d: false
  }
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as API,lr as __namedExportsOrder,fr as default};
