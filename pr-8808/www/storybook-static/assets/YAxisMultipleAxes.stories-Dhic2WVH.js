import{R as t}from"./iframe-Dgn5DCJH.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-ZWcbrHis.js";import{R as l}from"./zIndexSlice-QqS8Z36Y.js";import{C as x}from"./ComposedChart-FE6ZpSHp.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BU48mmo2.js";import{L as a}from"./Line-C-e1Y-MZ.js";import{X as c}from"./XAxis-CfRLXq_w.js";import{T as g}from"./Tooltip-BjtAKiQH.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BeXaPGxs.js";import"./get-DkFe6FfX.js";import"./Label-Cmtn2BVM.js";import"./Text-CMQp06--.js";import"./ZIndexLayer-ByUQiM3v.js";import"./index-CqO9CyqD.js";import"./index-DTNA8n4w.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C7bpG1p9.js";import"./redux-toolkit.esm-C7nXmpXI.js";import"./axisSelectors-B9bhl8ee.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BhlMQfNl.js";import"./tags-1ets24TJ.js";import"./Layer-CZaJJLMf.js";import"./types-BOPncRt_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-IsYz7uTL.js";import"./index-CJ66e0tx.js";import"./index-Dac3IUzf.js";import"./RechartsWrapper-CEkfW5RD.js";import"./index-Ce3lO8U-.js";import"./fillDefinitions-CHnWZbRz.js";import"./CartesianChart-B85Ek9nY.js";import"./chartDataContext-D2GTyuwe.js";import"./CategoricalChart-Cuyj_b8v.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CpiJPW2R.js";import"./Rectangle-eCEJdfFx.js";import"./useAnimationId-B6YM9eS-.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BXoyLVpv.js";import"./tooltipContext-n4QFSl9W.js";import"./ErrorBarContext-BQT3zfSk.js";import"./activeRowSelectors-BbF7jZGo.js";import"./activeStyles-BybyUknK.js";import"./SetGraphicalItem-BAic15dH.js";import"./getZIndexFromUnknown-COth9hvt.js";import"./useEffectiveDataKey-Cv0VucTn.js";import"./zoomAnimationRegistry-DB7n3xZ3.js";import"./Curve-CCiI2tFT.js";import"./step-D3w8or4a.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D37-7lx7.js";import"./Dot-DphKXAm8.js";import"./Symbols-BtHEm_In.js";import"./symbol-CYjg7WF2.js";import"./useIsDotOffScreen-BjN8S2dC.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CzYRErCB.js";import"./Sector-DixP5hRE.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
