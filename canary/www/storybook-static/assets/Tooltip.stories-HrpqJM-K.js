import{R as r}from"./iframe-CRI-s_VR.js";import{g}from"./utils-ePvtT4un.js";import{T as p}from"./TooltipArgs-Df-PoQrY.js";import{T as a}from"./Tooltip-BCObJbF1.js";import{R as h}from"./zIndexSlice-CJzYzqLB.js";import{L as c}from"./LineChart-BC2-7gvK.js";import{p as d}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-B5-Fu_Ut.js";import"./preload-helper-Dp1pzeXC.js";import"./index-DLAWzDzB.js";import"./index-zSOqWWK2.js";import"./resolveDefaultProps-DBm1VC2l.js";import"./get-DkFe6FfX.js";import"./ZIndexLayer-DRo4lx2e.js";import"./redux-toolkit.esm-BzQOVD1R.js";import"./useAnimationId-uy-uN1ve.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./RechartsWrapper-DY5dWwM1.js";import"./axisSelectors-B6M5cAZT.js";import"./polarAxisSelectors-CSY-T7HB.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-DjXyNMUD.js";import"./index-CmJsjmjz.js";import"./index-BbybdsZK.js";import"./renderedTicksSlice-DdaMGCAN.js";import"./index-GMlzOelA.js";import"./fillDefinitions-ffn-gQpo.js";import"./types-Dvxlu7HY.js";import"./Curve-ClZaq8Q9.js";import"./step-B9HuswIc.js";import"./path-BBMZd4YL.js";import"./Cross-_R1rEwfv.js";import"./Rectangle-Cdxpiyn3.js";import"./util-Dxo8gN5i.js";import"./Sector-Bfpbfjpi.js";import"./CartesianChart-Bg4frQtm.js";import"./chartDataContext-DySLBeNR.js";import"./CategoricalChart-DbImi5Ml.js";import"./getRadiusAndStrokeWidthFromDot-CJmldMJY.js";import"./Layer-CMrZgKdn.js";import"./dataEntryStyles-CgoTqq9P.js";import"./Label-t7W1aGp0.js";import"./Text-DjEFEp56.js";import"./ActivePoints-Dc6IoQd3.js";import"./Dot-DloWDNj6.js";import"./activeStyles-SpEaJlaZ.js";import"./Symbols-BdClyXBc.js";import"./symbol-BYIkr6hg.js";import"./ErrorBarContext-P0OD53YC.js";import"./SetGraphicalItem-Ct0JVK5M.js";import"./ActiveShapeUtils-hg8Z2hVZ.js";import"./useEffectiveDataKey-Bjhswz_p.js";const fr={argTypes:p,component:a},t={render:s=>{const[n,o]=[600,300];return r.createElement(h,{width:"100%",height:o},r.createElement(c,{width:n,height:o,margin:{top:20,right:20,bottom:20,left:20},data:d},r.createElement(f,{dataKey:"uv"}),r.createElement(a,{...s})))},args:{...g(p),trigger:"hover",shared:!1,useTranslate3d:!1}},lr=["API"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
