import{R as t}from"./iframe-BIhbIIO3.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CPf8e2EP.js";import{R as l}from"./zIndexSlice-K47-P8dZ.js";import{C as x}from"./ComposedChart-CXLfpl9s.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CPAY9AJE.js";import{L as a}from"./Line-C9H1pJ8X.js";import{X as c}from"./XAxis-BdLGtB_M.js";import{T as g}from"./Tooltip-C8Rpe5bG.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BWmQZNrv.js";import"./get-DkFe6FfX.js";import"./Label-D3wp83bo.js";import"./Text-DWrrVuzo.js";import"./ZIndexLayer-B_2WS7je.js";import"./index-C-qtlBRV.js";import"./index-Bdt5goKR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cfc7Lsrm.js";import"./redux-toolkit.esm-B90ydxYX.js";import"./axisSelectors-VVXvaH2V.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D3J1TIz6.js";import"./tags-1ets24TJ.js";import"./Layer-Dbsvg8Tr.js";import"./types-BoCec363.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B6krMquY.js";import"./index-O2M0RtZP.js";import"./index-ARnUtcwK.js";import"./RechartsWrapper-Bk4tSFUi.js";import"./index-B4iZSpQo.js";import"./fillDefinitions-wWdzyFCn.js";import"./CartesianChart-CxFW__ov.js";import"./chartDataContext-Bj5QoBPw.js";import"./CategoricalChart-Dd9Rh9JI.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles--WVJL8K6.js";import"./Rectangle-B_zqwh8E.js";import"./useAnimationId-B5oZ9mXS.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BBaL-e3p.js";import"./tooltipContext-BK3xPTtq.js";import"./ErrorBarContext-DNU2Fith.js";import"./activeStyles-DTuJQvym.js";import"./SetGraphicalItem-BKOvnvti.js";import"./getZIndexFromUnknown-Djqno0dU.js";import"./useEffectiveDataKey-D7khUh-T.js";import"./getRadiusAndStrokeWidthFromDot-CZ4oCJc8.js";import"./Curve-Cqae-5a2.js";import"./step-BK8iabkU.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B4s1zadd.js";import"./Dot-BkXMaDyA.js";import"./Symbols-Crdc9ijv.js";import"./symbol-CbNZKr0m.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BKyfhgYy.js";import"./Sector-DZMXy6is.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
