import{R as t}from"./iframe-CzmI0hLl.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D7GSPUuq.js";import{R as l}from"./zIndexSlice-COq5pk6f.js";import{C as x}from"./ComposedChart-BdNbfjvQ.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BqP2vhy6.js";import{L as a}from"./Line-BsXgGufU.js";import{X as c}from"./XAxis-MSkpW47S.js";import{T as g}from"./Tooltip-BT0Vuo_W.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BaC_RIul.js";import"./get-DkFe6FfX.js";import"./Label-B0JbmJru.js";import"./Text-BrJK9Aje.js";import"./ZIndexLayer-e8a_sAuO.js";import"./index-B-QVIPsH.js";import"./index-CV_Cz3tU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BWnwIHC4.js";import"./redux-toolkit.esm-Dnk-fqd6.js";import"./axisSelectors-DA_aVUGn.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Cx7BlOcp.js";import"./tags-1ets24TJ.js";import"./Layer-CxIEpyy9.js";import"./types-yhQaf32_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CHnEVdcs.js";import"./index-CQXSC00-.js";import"./index-DBJSZKM-.js";import"./RechartsWrapper-0n_o8D1v.js";import"./index-Dj21xzkz.js";import"./fillDefinitions-BJxX2P5e.js";import"./CartesianChart-DHHiTk_R.js";import"./chartDataContext-BrdFErJC.js";import"./CategoricalChart-DjvtaV_d.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CvVwwJEj.js";import"./Rectangle-DlW5lTZ4.js";import"./useAnimationId-D4wn6DqC.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHd361Qc.js";import"./tooltipContext-D-dp1XEl.js";import"./ErrorBarContext-1TMR3c6G.js";import"./activeStyles-CPMEiR1t.js";import"./SetGraphicalItem-DOy-i4yY.js";import"./getZIndexFromUnknown-Oy_lQnHj.js";import"./useEffectiveDataKey-DuAQYPTp.js";import"./useIsDotOffScreen-CySylA-N.js";import"./Curve-Ax-wbDja.js";import"./step-CAXZpKKJ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Dn9TCc-q.js";import"./Dot-BTV5YnyI.js";import"./Symbols-B_G0pLlY.js";import"./symbol-DSfAHxrw.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfeiecN5.js";import"./Sector-CeMhPqvR.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
