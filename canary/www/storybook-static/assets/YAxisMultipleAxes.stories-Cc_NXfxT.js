import{R as t}from"./iframe-CLjaqnAT.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-B6ffazkQ.js";import{R as l}from"./zIndexSlice-Dra26Hz0.js";import{C as x}from"./ComposedChart-Ctl9Wm53.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CoUvuouJ.js";import{L as a}from"./Line-BjxGVe4h.js";import{X as c}from"./XAxis-fQnBjS6F.js";import{T as g}from"./Tooltip-BKJHM1RC.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Lvi5Iykm.js";import"./get-CjriyByo.js";import"./Label-BuiUWea9.js";import"./Text-Dur9aTzz.js";import"./ZIndexLayer-CeWgx6zC.js";import"./index-DSqBgRR7.js";import"./index-BzMIk4bo.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-9gmyP701.js";import"./redux-toolkit.esm-BYptY1BX.js";import"./axisSelectors-CbA1e5AV.js";import"./diverging-B4bULup_.js";import"./CartesianAxis-tyJfwNtV.js";import"./Layer-B7FeTkw6.js";import"./types-qiEr4_MB.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DmRXyKXb.js";import"./index-DwXnB6pk.js";import"./index-Biy1PN88.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-DbAl2Zkb.js";import"./index-ZIgDt0Id.js";import"./fillDefinitions-B25O32J1.js";import"./CartesianChart-4zN_UbFc.js";import"./chartDataContext-wCGiV28k.js";import"./CategoricalChart-Cer-QsSV.js";import"./dataEntryStyles-CkzJm758.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-Dh-oNGwI.js";import"./useAnimationId-ZyhEvp6G.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CVq8VLLv.js";import"./tooltipContext-A_VA6mqo.js";import"./ErrorBarContext-DjPiDKP0.js";import"./activeStyles-Cae7fMkT.js";import"./SetGraphicalItem-98S_hhj_.js";import"./getZIndexFromUnknown-DRJfmvVu.js";import"./useEffectiveDataKey-DItjP70_.js";import"./omit-BdR0mz_q.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BuLtKiA0.js";import"./Curve-BhXiVv0R.js";import"./step-DTSnA1fx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-DjXDHGG0.js";import"./Dot-CR6xtcnf.js";import"./Symbols-XJvHSiku.js";import"./symbol-BUKB-QhU.js";import"./getUniqPayload-B2-1BPv-.js";import"./uniqBy-vpKdZ28D.js";import"./iteratee-BPZWAqXo.js";import"./Cross-CLWJiHQk.js";import"./Sector-ThLsilLg.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
