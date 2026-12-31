import{R as r}from"./iframe-TePIxSql.js";import{g}from"./utils-ePvtT4un.js";import{T as p}from"./TooltipArgs-Df-PoQrY.js";import{T as a}from"./Tooltip-CvpEgpRT.js";import{R as h}from"./zIndexSlice-mXjMd11W.js";import{L as c}from"./LineChart-a4D-G2Dy.js";import{p as d}from"./Page-Cj8EiXz7.js";import{L as f}from"./Line-C1fHQa1J.js";import"./preload-helper-Dp1pzeXC.js";import"./index-BX-0FK-z.js";import"./index-DnU7MC24.js";import"./resolveDefaultProps-B40xLmoh.js";import"./get-DkFe6FfX.js";import"./ZIndexLayer-CLqUXpql.js";import"./redux-toolkit.esm-BoeXorXw.js";import"./useAnimationId-DFCTbVkA.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./RechartsWrapper-CHCTk-FV.js";import"./axisSelectors-Bl1Uvdyp.js";import"./viewport-CoUNEuAt.js";import"./PolarUtils-CTnnDHZv.js";import"./diverging-Dlnc71xB.js";import"./index-BPnoGM86.js";import"./index-ClMsjAiF.js";import"./renderedTicksSlice-BvmhM-hi.js";import"./index-DPXaj-Ns.js";import"./fillDefinitions-DSiKr5Yq.js";import"./types-Bx3wykIu.js";import"./Curve-DNt5XYHW.js";import"./step-Cz87JRMM.js";import"./path-BBMZd4YL.js";import"./Cross-CDqHA92S.js";import"./Rectangle-jj8Ge-F5.js";import"./util-Dxo8gN5i.js";import"./Sector-CXyzowrf.js";import"./CartesianChart-CZNN-sEH.js";import"./chartDataContext-BkBYCvjE.js";import"./CategoricalChart-Dkos94GK.js";import"./once-Cymp7K-m.js";import"./Layer-BmT2zrpG.js";import"./zoomAnimationRegistry-BR7Hstvk.js";import"./dataEntryStyles-BCnlLyFm.js";import"./Label-Cwa8APwi.js";import"./Text-Cza809Kh.js";import"./ActivePoints-CNA0QD3r.js";import"./Dot-DnTwrhSy.js";import"./Symbols-BdarnX1D.js";import"./symbol-D-hoXxMK.js";import"./activeStyles-BGV4sqyK.js";import"./ErrorBarContext-Cjl1VgU6.js";import"./SetGraphicalItem-dp8pD0-w.js";import"./useIsDotOffScreen-C8hfFLGO.js";import"./ActiveShapeUtils-DMHAcSYP.js";import"./useEffectiveDataKey-CFL4MbsO.js";const ur={argTypes:p,component:a},t={render:s=>{const[n,o]=[600,300];return r.createElement(h,{width:"100%",height:o},r.createElement(c,{width:n,height:o,margin:{top:20,right:20,bottom:20,left:20},data:d},r.createElement(f,{dataKey:"uv"}),r.createElement(a,{...s})))},args:{...g(p),trigger:"hover",shared:!1,useTranslate3d:!1}},Tr=["API"];var e,i,m;t.parameters={...t.parameters,docs:{...(e=t.parameters)==null?void 0:e.docs,source:{originalSource:`{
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
}`,...(m=(i=t.parameters)==null?void 0:i.docs)==null?void 0:m.source}}};export{t as API,Tr as __namedExportsOrder,ur as default};
