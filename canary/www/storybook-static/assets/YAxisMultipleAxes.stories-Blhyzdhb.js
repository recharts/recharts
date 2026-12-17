import{R as t}from"./iframe-DgYM2KQX.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BVHk4WLc.js";import{R as l}from"./zIndexSlice-Bjjiaa_a.js";import{C as x}from"./ComposedChart-B4cvsVn6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DkFHtYW8.js";import{L as a}from"./Line-b_PF9eq3.js";import{X as c}from"./XAxis-C7HtWzBz.js";import{T as g}from"./Tooltip-BMrIIYNW.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-GHJIaQe1.js";import"./get-DkFe6FfX.js";import"./Label-BxMT_5yV.js";import"./Text-BTXJbaZm.js";import"./ZIndexLayer-NOZwYfUG.js";import"./index-JRvaTR9M.js";import"./index-yM5LFt0C.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-COsv2M-o.js";import"./redux-toolkit.esm-BmJbBYvn.js";import"./axisSelectors-DZxAFpdl.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-QYOsP2aY.js";import"./tags-1ets24TJ.js";import"./Layer-V61gCekb.js";import"./types-BNfxE57L.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D_ZLAqqK.js";import"./index-CjpKwtgP.js";import"./index-DcAsfbMH.js";import"./RechartsWrapper-CyoTGpVo.js";import"./index-CIjwSYkz.js";import"./fillDefinitions-BJlM0FNl.js";import"./CartesianChart-BtwyPbQ3.js";import"./chartDataContext-C2GH7kcv.js";import"./CategoricalChart-COAZRC1O.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-LKn8zSQ7.js";import"./Rectangle-CYeDKGPB.js";import"./useAnimationId-DYU6hPQB.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-De-lLeLX.js";import"./tooltipContext-BUH93LjF.js";import"./ErrorBarContext-Bpkyvmmw.js";import"./activeStyles-CH5FLZCQ.js";import"./SetGraphicalItem-CQhvMXAa.js";import"./getZIndexFromUnknown-DPCj2PhC.js";import"./useEffectiveDataKey-B-8YX-CW.js";import"./getMaxDotSize-dOyf6nZL.js";import"./Curve-B1xA0Ssu.js";import"./step-C2zpVsza.js";import"./path-BBMZd4YL.js";import"./ActivePoints-cm5mXvxv.js";import"./Dot-l6JulYQd.js";import"./Symbols-D6SQ7hAy.js";import"./symbol-Bwu5VOiT.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Bj6cZmgE.js";import"./Sector-CIsEHIEP.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
