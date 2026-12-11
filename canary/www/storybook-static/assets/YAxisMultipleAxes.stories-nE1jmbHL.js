import{R as t}from"./iframe-BM7weDHo.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-IO6Nzp4C.js";import{R as l}from"./zIndexSlice-D1FBxgv-.js";import{C as x}from"./ComposedChart-d33goeI1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CAWZ448C.js";import{L as a}from"./Line-Bh37lvE1.js";import{X as c}from"./XAxis-C-ExQ1Wv.js";import{T as g}from"./Tooltip-C5hJ8f9e.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DgEHPig9.js";import"./get-DkFe6FfX.js";import"./Label-CSS3b677.js";import"./Text-DOnwSn6b.js";import"./ZIndexLayer-k2fyCudG.js";import"./index-iE6QB-Kl.js";import"./index-Ct1JNB_A.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B82vuvR8.js";import"./redux-toolkit.esm-Dc8_Cras.js";import"./axisSelectors-DyQKVVRg.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-CRxgDbos.js";import"./tags-1ets24TJ.js";import"./Layer-SwOfpa2j.js";import"./types-0SxcE29h.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BWFRjKn-.js";import"./index-BV3rb3Ie.js";import"./index-OT8niHCP.js";import"./RechartsWrapper-dRVjp4Gh.js";import"./index-BglS5sx6.js";import"./fillDefinitions-SjiVHOJ3.js";import"./CartesianChart-Cf2fOKNh.js";import"./chartDataContext-Cpx_pVvf.js";import"./CategoricalChart-DeDf4oEQ.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C0T4Q9jC.js";import"./Rectangle-CeR7POMQ.js";import"./useAnimationId-CNCF7V8J.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CNZp0s79.js";import"./tooltipContext-DuWBMNqT.js";import"./ErrorBarContext-AVCmo4LK.js";import"./activeStyles-CHr3ul7_.js";import"./SetGraphicalItem-CU6KGWXI.js";import"./getZIndexFromUnknown-C7-KOg3g.js";import"./useEffectiveDataKey-RtPU85lU.js";import"./getRadiusAndStrokeWidthFromDot-B-OsD1AF.js";import"./Curve-CkppEGg3.js";import"./step-CMEBagM9.js";import"./path-BBMZd4YL.js";import"./ActivePoints-fBcp0A9q.js";import"./Dot-B-H3YTth.js";import"./Symbols-B0gCESyj.js";import"./symbol-GyXTtW4R.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BWf1-ERd.js";import"./Sector-BG_Kf1OT.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Kt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Kt as __namedExportsOrder,vt as default};
