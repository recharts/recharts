import{R as t}from"./iframe-DVKB1Cvi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-Y9BzyWGM.js";import{R as l}from"./zIndexSlice-BQOz6z2v.js";import{C as x}from"./ComposedChart-Co76Y9p-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BvT7qS2_.js";import{L as a}from"./Line-CljbBlif.js";import{X as c}from"./XAxis-DOvsSkDS.js";import{T as g}from"./Tooltip-CJIftEWs.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-COZWk0IP.js";import"./get-cmkoey9f.js";import"./Label-DRd7kwT3.js";import"./Text-SuEoga3D.js";import"./ZIndexLayer-lk15BKmV.js";import"./index-CqBNpOyg.js";import"./index-ytvIF__v.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DpBWcm-P.js";import"./redux-toolkit.esm-ChdzBqnx.js";import"./axisSelectors-BzKH_6xp.js";import"./diverging-DnGITasq.js";import"./CartesianAxis-wU3xU0md.js";import"./Layer-CvzdCOZ-.js";import"./types-CXZZ3_Fj.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B7wX7E2a.js";import"./index-C-X8Pb32.js";import"./index-B4vvq0GJ.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-6qwXUNH_.js";import"./index-D6GGByAU.js";import"./fillDefinitions-CDudqjwF.js";import"./CartesianChart-D9kEwLql.js";import"./chartDataContext-vQEgm9up.js";import"./CategoricalChart-BMC5MBq4.js";import"./dataEntryStyles-CrKLSj-U.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-EA_cEMQ9.js";import"./useAnimationId-BaNDHDHm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DFE_3tiw.js";import"./tooltipContext-C-8yOGJE.js";import"./ErrorBarContext-DJPh77Ex.js";import"./activeStyles-BH16cxpJ.js";import"./SetGraphicalItem-CgAJsrB8.js";import"./getZIndexFromUnknown-BSC-sVwa.js";import"./useEffectiveDataKey-C9HS4eMi.js";import"./useZoomAwareAnimation-DkyH4yaA.js";import"./omit-Cbse_hoe.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-t3csaFxz.js";import"./Curve-DdIaMTBv.js";import"./step-DZJDQr90.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CaahKIEf.js";import"./Dot-CRgitebC.js";import"./Symbols-CWqyXPlD.js";import"./symbol-B3wagsk3.js";import"./getUniqPayload-B-RmqOKk.js";import"./uniqBy-CRtBRWW_.js";import"./iteratee-CY05I6kt.js";import"./Cross-BTJ1TcYp.js";import"./Sector-DRMU3ziw.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
