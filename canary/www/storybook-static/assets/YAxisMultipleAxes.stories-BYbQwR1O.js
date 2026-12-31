import{R as t}from"./iframe-DVHNH_9t.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CZB6yBTj.js";import{R as l}from"./zIndexSlice-DjKaxuLr.js";import{C as x}from"./ComposedChart-CH_17MTX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-vlFSJJ1V.js";import{L as a}from"./Line-Bd2AVeqb.js";import{X as c}from"./XAxis-CuKxdN_P.js";import{T as g}from"./Tooltip-Da0JgBKm.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CArz_tjw.js";import"./get-DkFe6FfX.js";import"./Label-CBF_DNlt.js";import"./Text-57LUGmIy.js";import"./ZIndexLayer-BCa_z_yn.js";import"./index-DttaZbKy.js";import"./index-ourwjRFB.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BUUV-fzw.js";import"./redux-toolkit.esm-Dal9RDNK.js";import"./zoomAnimationRegistry-q9ChwoZM.js";import"./renderedTicksSlice-B75rcGpx.js";import"./index-CNMSNhvD.js";import"./index-BXYvuTJ-.js";import"./axisSelectors-O8bzzVMi.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CeQDHZRt.js";import"./tags-1ets24TJ.js";import"./Layer-lp1fsi48.js";import"./types-BJLW_rzL.js";import"./getTicks-CrM5znhP.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-D5afEVSc.js";import"./index-BwessGsk.js";import"./fillDefinitions-DLjZ4D9_.js";import"./CartesianChart-CxSvN8VV.js";import"./chartDataContext-BkGaf-TV.js";import"./CategoricalChart-CJpY9W2a.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BosyEFUi.js";import"./Rectangle-CV6ALixS.js";import"./useAnimationId-BKXvFxxC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CcPiBZik.js";import"./tooltipContext-DV69Mrm5.js";import"./ErrorBarContext-K_axYbiL.js";import"./activeRowSelectors-DKMqVXx6.js";import"./activeStyles-B0QJjdw1.js";import"./SetGraphicalItem-TVWNw0dQ.js";import"./getZIndexFromUnknown-ByKbie5J.js";import"./useEffectiveDataKey-DKysoTwp.js";import"./combineBarPosition-Bs4xkZEm.js";import"./Curve-CbG53i1p.js";import"./step-1QL6u4wZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-IipZOLwZ.js";import"./Dot-CsopHNvu.js";import"./Symbols-DD-r6ro7.js";import"./symbol-CHbj-WqO.js";import"./useIsDotOffScreen-D7GSXDb6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BpyKM74w.js";import"./Sector-BMS71qOx.js";const Tt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Wt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
  render: (args: Args) => {
    return <article style={{
      display: 'flex',
      flexDirection: 'column'
    }}>
        <div style={{
        width: '100%'
      }}>
          <ResponsiveContainer width="100%" height={500}>
            <ComposedChart data={pageData}>
              <Bar dataKey="pv" fill="red" yAxisId="right" />
              <Bar dataKey="uv" fill="red" yAxisId="right-mirror" />
              <Line dataKey="amt" fill="green" yAxisId="left" />
              <Line dataKey="amt" fill="green" yAxisId="left-mirror" />

              <XAxis padding={{
              left: 50,
              right: 50
            }} dataKey="name" scale="band" />
              <YAxis {...args} yAxisId="left" orientation="left" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="left-mirror" orientation="left" mirror tickCount={8} />
              <YAxis {...args} yAxisId="right" orientation="right" domain={['dataMin-20', 'dataMax']} />
              <YAxis {...args} yAxisId="right-mirror" orientation="right" mirror tickCount={20} />

              <Tooltip />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
        <h4>
          {\`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element\`}
        </h4>
      </article>;
  },
  args: getStoryArgsFromArgsTypesObject(YAxisArgs)
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Wt as __namedExportsOrder,Tt as default};
