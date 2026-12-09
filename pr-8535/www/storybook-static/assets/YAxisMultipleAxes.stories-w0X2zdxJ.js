import{R as t}from"./iframe-Duadgy9c.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B26dJ3W0.js";import{R as l}from"./zIndexSlice-YHdPWa9w.js";import{C as x}from"./ComposedChart-Cr0K6mYb.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-vQBl0EbK.js";import{L as a}from"./Line-C9DwVe50.js";import{X as c}from"./XAxis-DmA6oJYl.js";import{T as g}from"./Tooltip-C-dCl3Di.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BSpXD4j9.js";import"./get-DleaNqK5.js";import"./Label-DrrbQ9Xt.js";import"./Text-B0bNrRmT.js";import"./ZIndexLayer-DY_BdW3X.js";import"./index-DsC9h8b6.js";import"./index-Jcz6kq28.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BlToL2c4.js";import"./redux-toolkit.esm-CkK4qGpA.js";import"./axisSelectors-DIbPO2e0.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BWGy6psR.js";import"./Layer-TtE_hWzj.js";import"./types-kQh3k8Ci.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-bNvKWVUW.js";import"./index-BDbIJgRO.js";import"./index-OFZZUq-6.js";import"./tags-DEgQpUev.js";import"./RechartsWrapper-CixAe_6G.js";import"./index-C3FiRBfF.js";import"./fillDefinitions-C6HgwBxT.js";import"./CartesianChart-Dt1f-FZ7.js";import"./chartDataContext-CCGeQZby.js";import"./CategoricalChart-D7ydXVNb.js";import"./dataEntryStyles-k1rJNBZr.js";import"./Rectangle-DSTj7zXg.js";import"./useAnimationId-CZ4aGbd6.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DPbkBMae.js";import"./tooltipContext-Cl30_5G4.js";import"./ErrorBarContext-B6-Jun_Z.js";import"./activeStyles-CKyQssgK.js";import"./SetGraphicalItem-Buw32p1P.js";import"./getZIndexFromUnknown-Md601eU-.js";import"./useEffectiveDataKey-B-Wt_SqC.js";import"./omit-DTiYRn79.js";import"./isArguments-DzvjNz4R.js";import"./toFinite-C8RTRdg6.js";import"./getRadiusAndStrokeWidthFromDot-CEqcZiXl.js";import"./Curve-B_OSE1oW.js";import"./step-DfDGhLBD.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DjxEH_MG.js";import"./Dot-ow2zJlOn.js";import"./Symbols-72MNJRq_.js";import"./symbol-XB7btxz8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-CfOc5Jc2.js";import"./Sector-8JFuYtP9.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
