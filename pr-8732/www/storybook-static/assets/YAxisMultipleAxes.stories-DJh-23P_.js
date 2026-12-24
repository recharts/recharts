import{R as t}from"./iframe-DyFetW5w.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BU9brIbF.js";import{R as l}from"./zIndexSlice-Ddc6C3q0.js";import{C as x}from"./ComposedChart-OKxZ65Mm.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BLopZoai.js";import{L as a}from"./Line-PqTYCF-B.js";import{X as c}from"./XAxis-2VtJb8pP.js";import{T as g}from"./Tooltip-DrgRi2h3.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CfRCJV1q.js";import"./get-DkFe6FfX.js";import"./Label-DLByBd9m.js";import"./Text-B6qlCO7O.js";import"./ZIndexLayer-DrJMaxo1.js";import"./index-BQ3Rz-tG.js";import"./index-BvtZ_X-6.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BHm-uozl.js";import"./redux-toolkit.esm-B1IpTwdU.js";import"./axisSelectors-B0_5qVWY.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BmUBhi8Y.js";import"./tags-1ets24TJ.js";import"./Layer-CPamdrbh.js";import"./types-D9nOFvk5.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Bp82PSWx.js";import"./index-Cfz7Gbn2.js";import"./index-Cb8suMd7.js";import"./RechartsWrapper-BvSwpmqt.js";import"./index-DFBoAGe5.js";import"./fillDefinitions-DE_A2Ax9.js";import"./CartesianChart-Dz_TJMaw.js";import"./chartDataContext-Cznh_SgX.js";import"./CategoricalChart-Dpx4AEX7.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BwPkk0U4.js";import"./Rectangle-Xfkv4XB0.js";import"./useAnimationId-ygHi6mF3.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BYuE45s0.js";import"./tooltipContext-DUZu0uWu.js";import"./ErrorBarContext-St-dJY5v.js";import"./activeStyles-7VSGqtIQ.js";import"./SetGraphicalItem-XUjEkQZI.js";import"./getZIndexFromUnknown-Dad9UJKB.js";import"./useEffectiveDataKey-BINaR3Xe.js";import"./useIsDotOffScreen-BjDM4I8G.js";import"./Curve-D4ux9yCy.js";import"./step-CWnz5FNz.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BBBtG2oC.js";import"./Dot-DD8vlKik.js";import"./Symbols-C3UFJadN.js";import"./symbol-BowC6ugy.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BK5EEkwD.js";import"./Sector-CUporAUv.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
