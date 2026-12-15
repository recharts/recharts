import{R as r}from"./iframe-DX1C031P.js";import{g}from"./utils-ePvtT4un.js";import{T as p}from"./TooltipArgs-Df-PoQrY.js";import{T as a}from"./Tooltip-BgC0iN7b.js";import{R as h}from"./zIndexSlice-ClgxFEjK.js";import{L as c}from"./LineChart-CkicsMpK.js";import{p as d}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-IF5I0TuD.js";import"./preload-helper-Dp1pzeXC.js";import"./index-CEKXG0_t.js";import"./index-eMfV3nUA.js";import"./resolveDefaultProps-Do2sCwWs.js";import"./get-DkFe6FfX.js";import"./ZIndexLayer-Gqzmj7X0.js";import"./redux-toolkit.esm-C6eERoWM.js";import"./useAnimationId-QzzsaYWI.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./RechartsWrapper-BUMEj2zl.js";import"./axisSelectors-CEI7oiQA.js";import"./polarAxisSelectors-DlE1RMO-.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-3l5KI9z8.js";import"./index-74kwM8Uf.js";import"./renderedTicksSlice-DmjfKYNA.js";import"./index-D2aMILWy.js";import"./fillDefinitions-BJIVAvqa.js";import"./types-CoAU7pAj.js";import"./Curve-CPyclN1-.js";import"./step-BKIP4o3w.js";import"./path-BBMZd4YL.js";import"./Cross-DAqO5txu.js";import"./Rectangle-BY-oiTep.js";import"./util-Dxo8gN5i.js";import"./Sector-Do77mhrj.js";import"./CartesianChart-DLJKxMgv.js";import"./chartDataContext-DeBPoQjo.js";import"./CategoricalChart-DKvmrdoN.js";import"./getRadiusAndStrokeWidthFromDot-D0LAEcsi.js";import"./Layer-DyYN9Jbv.js";import"./dataEntryStyles-BDo1UwOH.js";import"./Label-D5jcQE2Y.js";import"./Text-Dhkt1ePX.js";import"./ActivePoints-CaWuJbIJ.js";import"./Dot-SQ5C3fcx.js";import"./activeStyles-Cmjd_HAr.js";import"./Symbols-CVz-ojDl.js";import"./symbol-BB_di9zJ.js";import"./ErrorBarContext-BWOaqxHI.js";import"./SetGraphicalItem-vc6bJ_l3.js";import"./ActiveShapeUtils-D-IGAWqu.js";import"./useEffectiveDataKey-D4Uk7g0U.js";const fr={argTypes:p,component:a},t={render:s=>{const[n,o]=[600,300];return r.createElement(h,{width:"100%",height:o},r.createElement(c,{width:n,height:o,margin:{top:20,right:20,bottom:20,left:20},data:d},r.createElement(f,{dataKey:"uv"}),r.createElement(a,{...s})))},args:{...g(p),trigger:"hover",shared:!1,useTranslate3d:!1}},lr=["API"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
