import{R as t}from"./iframe-DiYKDWsa.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-CWWnMgL9.js";import{R as l}from"./zIndexSlice-CPNsF5uL.js";import{C as x}from"./ComposedChart-Iel4vY3b.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-peacvC8J.js";import{L as a}from"./Line-DqsupVpS.js";import{X as c}from"./XAxis-Bzu6Ttp6.js";import{T as g}from"./Tooltip-ja6fzKQE.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-D-bxjqET.js";import"./get-DkFe6FfX.js";import"./Label-Ba7k4_NQ.js";import"./Text-B5bZl3xM.js";import"./ZIndexLayer-D3gK84VN.js";import"./index-DXLijPjX.js";import"./index-CrLpR6VL.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-rJXIdn4O.js";import"./redux-toolkit.esm-B6_b5OLD.js";import"./axisSelectors-CGH60tX3.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-D1oHYV-o.js";import"./tags-1ets24TJ.js";import"./Layer-BUoLrl7M.js";import"./types-BiZ7AU0l.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-zyC3cLOb.js";import"./index-Z74IntVz.js";import"./index-BiYQhqPj.js";import"./RechartsWrapper-Hxcm92As.js";import"./index-gSgK5ZEw.js";import"./fillDefinitions-B24oltNW.js";import"./CartesianChart-BXZCnTYp.js";import"./chartDataContext-CNhBvr5P.js";import"./CategoricalChart-HUaxEgfV.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Dfar-6Qn.js";import"./Rectangle-DWgeBfac.js";import"./useAnimationId-CwT-r0dI.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BJYmbgSV.js";import"./tooltipContext-CGP1S-mj.js";import"./ErrorBarContext-C33fL2Gb.js";import"./activeStyles-CI1XEyuv.js";import"./SetGraphicalItem-7wuEt-4n.js";import"./getZIndexFromUnknown-CFKQanDb.js";import"./useEffectiveDataKey-BRgcldWM.js";import"./useIsDotOffScreen-Dm9JVCIa.js";import"./Curve-Dz8vUehM.js";import"./step-BoIpFJzU.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BX4V5QfK.js";import"./Dot-C__6zPsY.js";import"./Symbols-DUe2krQt.js";import"./symbol-egHDLnx0.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-ByBi95Wf.js";import"./Sector-D-IWC2UK.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
