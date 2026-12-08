import{R as t}from"./iframe-76lPRmCK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Dc0j_Cz4.js";import{R as l}from"./zIndexSlice-78B4sQUk.js";import{C as x}from"./ComposedChart-BvDzi_ml.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DuJv3_Is.js";import{L as a}from"./Line-CV2iYeRo.js";import{X as c}from"./XAxis-CeHWZIfR.js";import{T as g}from"./Tooltip-DI5BTyCQ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BfyxItwW.js";import"./get-cmkoey9f.js";import"./Label-ZBDNvnVA.js";import"./Text-BbpnDADx.js";import"./ZIndexLayer-nTtyjQ_y.js";import"./index-B975qK5B.js";import"./index-BM6xXtsm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-KWIFXb9n.js";import"./redux-toolkit.esm-yRU8SLY8.js";import"./axisSelectors-BxITNBiW.js";import"./diverging-CLUY1ETt.js";import"./CartesianAxis-CFIoFlQq.js";import"./Layer-Bl4_p7tQ.js";import"./types-DenrudN8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-75xhJAcv.js";import"./index-BMsBarW3.js";import"./index-D-zUaDrn.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-BrK-Aryd.js";import"./index-n2xnZ2a-.js";import"./fillDefinitions-BTZ0tgSM.js";import"./CartesianChart-armW5EbT.js";import"./chartDataContext-VntjW93M.js";import"./CategoricalChart-BjdNeZus.js";import"./dataEntryStyles-DRwXtOFr.js";import"./Rectangle-C_wWL1Xb.js";import"./useAnimationId-zHM8H0JV.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CdwKqwjG.js";import"./tooltipContext-B8kSaRpy.js";import"./ErrorBarContext-BQq0_Wa6.js";import"./activeStyles-D87wh8s_.js";import"./SetGraphicalItem-4PKddJ8E.js";import"./getZIndexFromUnknown-B-e7Sp56.js";import"./useEffectiveDataKey-lk57BKyR.js";import"./useZoomAwareAnimation-COnylpsr.js";import"./omit-DY-74xZv.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BXb_S4M7.js";import"./Curve-CtLise9H.js";import"./step-j0z1Q9Df.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C8PL7hwA.js";import"./Dot-SzxmAKW4.js";import"./Symbols-BgX9PhQk.js";import"./symbol-8CqJa3yJ.js";import"./getUniqPayload-CrLxrl6s.js";import"./uniqBy-CMdL50NP.js";import"./iteratee-CXsqtLH9.js";import"./Cross-BDUTLbao.js";import"./Sector-B7ht_Viz.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Lt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Lt as __namedExportsOrder,Rt as default};
