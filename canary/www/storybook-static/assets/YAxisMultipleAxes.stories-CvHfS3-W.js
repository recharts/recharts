import{R as t}from"./iframe-BQuQf-_C.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-sbX1BeZL.js";import{R as l}from"./zIndexSlice-ChFLwOWW.js";import{C as x}from"./ComposedChart-tznHaHnt.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DEjc3Tkt.js";import{L as a}from"./Line-3Xtv_cAW.js";import{X as c}from"./XAxis-TXrzrFHX.js";import{T as g}from"./Tooltip-LJTpUJFX.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CD9cqm4f.js";import"./get-DkFe6FfX.js";import"./Label-JYcbHtfC.js";import"./Text-JqyC4B9c.js";import"./ZIndexLayer-CeMqIXzM.js";import"./index-BBuamjEv.js";import"./index-B3AqEf65.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BTzcG8Zo.js";import"./redux-toolkit.esm-D-dIouTB.js";import"./axisSelectors-dt6vU28N.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BN7JVP-7.js";import"./tags-1ets24TJ.js";import"./Layer-CQPvILty.js";import"./types-RBiYJc71.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CMJWSazh.js";import"./index-BxBqtnHC.js";import"./index-kLMD1fWd.js";import"./RechartsWrapper-CkWuNeSQ.js";import"./index-DuFR1qMU.js";import"./fillDefinitions-_VNbgx2b.js";import"./CartesianChart-D9nUfS4V.js";import"./chartDataContext-BOojKRQS.js";import"./CategoricalChart-olnCsR4b.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DH6C5Zp8.js";import"./Rectangle-DU9rpoKk.js";import"./useAnimationId-DfcOQyMU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CgvgwgL3.js";import"./tooltipContext-CENQNkdN.js";import"./ErrorBarContext-BjZgATn7.js";import"./activeStyles-DQop2Xsr.js";import"./SetGraphicalItem-UdljUljB.js";import"./getZIndexFromUnknown-Chd9cf-k.js";import"./useEffectiveDataKey-CdG7Pfmp.js";import"./getRadiusAndStrokeWidthFromDot-DX4w6A1a.js";import"./Curve-SxA7h-6q.js";import"./step-CZYw-xmh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BGN-i3hj.js";import"./Dot-B54ka4yk.js";import"./Symbols-rMxVZ9BG.js";import"./symbol--gRScv8Z.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CRRMD8AT.js";import"./Sector-DOAlznpu.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
