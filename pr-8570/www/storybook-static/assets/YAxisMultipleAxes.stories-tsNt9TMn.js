import{R as t}from"./iframe-CqPV2Tyq.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DfVeoy15.js";import{R as l}from"./zIndexSlice-O3QGWWMf.js";import{C as x}from"./ComposedChart-DFeg3wlT.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BO624NC-.js";import{L as a}from"./Line-BbVv__wh.js";import{X as c}from"./XAxis-B9cMhATV.js";import{T as g}from"./Tooltip-JvVxY8Tn.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-gjMdEily.js";import"./get-DkFe6FfX.js";import"./Label-DKrW96wM.js";import"./Text-CCs1SfUo.js";import"./ZIndexLayer-Dmmu16FV.js";import"./index-D_Q2XeCQ.js";import"./index-DE-ZQC7t.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DxKhyATF.js";import"./redux-toolkit.esm-B3z6cWeT.js";import"./axisSelectors-Jhv_XqmM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BDYL--XL.js";import"./tags-1ets24TJ.js";import"./Layer-UDvDtKpB.js";import"./types-D8BYeHTA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-ttIgFtmj.js";import"./index-XB-vK-oZ.js";import"./index-CcF9kbm7.js";import"./RechartsWrapper-CNyzlz3h.js";import"./index-CzyPUHf3.js";import"./fillDefinitions-DFHzZppa.js";import"./CartesianChart-DatPIPDQ.js";import"./chartDataContext-B_9Ff40A.js";import"./CategoricalChart-BJU9YpiL.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CoNjy46n.js";import"./Rectangle-CXa-DRnL.js";import"./useAnimationId-C4slUqJ8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BviyHGCr.js";import"./tooltipContext-Ccb6RQOB.js";import"./ErrorBarContext-DdwFP5Ye.js";import"./activeStyles-CbvyKV33.js";import"./SetGraphicalItem-AEzuk5Ff.js";import"./getZIndexFromUnknown-BFyWDBJT.js";import"./useEffectiveDataKey-D4BpfoUQ.js";import"./getRadiusAndStrokeWidthFromDot-So0Cn4JI.js";import"./Curve-2UyjlI20.js";import"./step-DbeOjWgv.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B9FjL39k.js";import"./Dot-DtppiAxU.js";import"./Symbols-LIK1cFrB.js";import"./symbol-IKFsiG9o.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B73nuqDR.js";import"./Sector-DJstgniN.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
