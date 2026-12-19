import{R as t}from"./iframe-DZpUwiiX.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-Bv-cLVIx.js";import{R as l}from"./zIndexSlice-D1G5U0YB.js";import{C as x}from"./ComposedChart-BlUxbuo8.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C4Le6Q6A.js";import{L as a}from"./Line-Csa6sU7y.js";import{X as c}from"./XAxis-C6oEuGzD.js";import{T as g}from"./Tooltip-CWPpQurq.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DaQvfI7T.js";import"./get-DkFe6FfX.js";import"./Label-AYUpel7D.js";import"./Text-B5LsehR4.js";import"./ZIndexLayer-DQzrqEWj.js";import"./index-Dr59-aMA.js";import"./index-eXjGUTLU.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BJ6iZzvp.js";import"./redux-toolkit.esm-Bz0_Uik0.js";import"./axisSelectors-yo20hM47.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-Bpbkunph.js";import"./tags-1ets24TJ.js";import"./Layer-Bgie4YUn.js";import"./types-C7qjYxtV.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-6ZGSAN2A.js";import"./index-Bo3RxlIq.js";import"./index-CTV91YrD.js";import"./RechartsWrapper-x8LUKMX3.js";import"./index-DBXLh1jY.js";import"./fillDefinitions-RoO6JduD.js";import"./CartesianChart-DImwJWCK.js";import"./chartDataContext-CkX02b1m.js";import"./CategoricalChart-CC7E9wEI.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-B3H5AzkQ.js";import"./Rectangle-CwjmP43s.js";import"./useAnimationId-B0JER8pU.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DHKXIA4d.js";import"./tooltipContext-DgHYfRFF.js";import"./ErrorBarContext-D-Z4Yiti.js";import"./activeStyles-qRNo8i_L.js";import"./SetGraphicalItem-neWahidy.js";import"./getZIndexFromUnknown-BYTEdOIN.js";import"./useEffectiveDataKey-BJ09KQLU.js";import"./getMaxDotSize-Cu2rRZYu.js";import"./Curve-BuwJYf5b.js";import"./step-B0aUtA-5.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DRMFw6iN.js";import"./Dot-B-zY8Ppb.js";import"./Symbols-NZZXHEhX.js";import"./symbol-BgDJD8pa.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-98Qtm5j_.js";import"./Sector-ButGA87v.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
