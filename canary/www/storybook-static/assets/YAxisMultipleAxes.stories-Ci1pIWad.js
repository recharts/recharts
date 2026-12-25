import{R as t}from"./iframe-CnoVd_8e.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-jpFlTFqg.js";import{R as l}from"./zIndexSlice-Zsyf6swR.js";import{C as x}from"./ComposedChart-BD3sdjm5.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-8EI-x7tD.js";import{L as a}from"./Line-CJdCGILq.js";import{X as c}from"./XAxis-CY_C3YBd.js";import{T as g}from"./Tooltip-DERZBUdd.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7nEj3Xv.js";import"./get-DkFe6FfX.js";import"./Label-POoquyfE.js";import"./Text-D50O3KIC.js";import"./ZIndexLayer-XYclabAE.js";import"./index-CAxsfznq.js";import"./index-B0TanY0E.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CQRc8i_v.js";import"./redux-toolkit.esm-DAu7biLL.js";import"./axisSelectors-DGvmxJ2s.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-u5isw9DY.js";import"./tags-1ets24TJ.js";import"./Layer-CqI3KvzE.js";import"./types-BgHvzLmR.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-mGaxcpmH.js";import"./index-CnsImnS_.js";import"./index-JhRc-Dut.js";import"./RechartsWrapper-CrBt6PjW.js";import"./index-CHGYsvNW.js";import"./fillDefinitions-CEDcx9Jm.js";import"./CartesianChart-CeYrP8L5.js";import"./chartDataContext-DGDwMPv6.js";import"./CategoricalChart-BY9KjObd.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-Oq3eRI_q.js";import"./Rectangle-6QG1om1V.js";import"./useAnimationId-3kdzpKml.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DJOdCboD.js";import"./tooltipContext-DUlIkY4M.js";import"./ErrorBarContext-B66qZHVD.js";import"./activeStyles-BesdWYZG.js";import"./SetGraphicalItem-BjgLSmkp.js";import"./getZIndexFromUnknown-Cxp7adqR.js";import"./useEffectiveDataKey-G4F1w6ib.js";import"./Curve-CwToZ1LO.js";import"./step-BSTon0M6.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B72EnQq9.js";import"./Dot-BXU5_du2.js";import"./Symbols-ytnZ4V5N.js";import"./symbol-BuqHi4oJ.js";import"./useIsDotOffScreen-C4pT0uZB.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D7rfhKLF.js";import"./Sector-Vj91b1v0.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Mt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Mt as __namedExportsOrder,Kt as default};
