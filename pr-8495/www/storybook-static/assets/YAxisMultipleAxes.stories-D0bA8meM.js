import{R as t}from"./iframe-DfLrRbC6.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-QfagbZl4.js";import{R as l}from"./zIndexSlice-DfzaucB6.js";import{C as x}from"./ComposedChart-DCwuKg3f.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-v0qpyrZ1.js";import{L as a}from"./Line-CauIhSBc.js";import{X as c}from"./XAxis-BQWzMOrM.js";import{T as g}from"./Tooltip-DPECnqv0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C28Dij1e.js";import"./get-cmkoey9f.js";import"./Label-Bpk2s3id.js";import"./Text-BX7Aii3G.js";import"./ZIndexLayer-BwilxKxZ.js";import"./index-BaBFqHdY.js";import"./index-BiofaY3y.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CFeSFUUM.js";import"./redux-toolkit.esm-CPEnOpkr.js";import"./axisSelectors-BWiGedLH.js";import"./diverging-BsGZqnRm.js";import"./CartesianAxis-BAZT6z2n.js";import"./Layer-CF3Gn38g.js";import"./types-DqbLoKLG.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CGGJjLUj.js";import"./index-B1nzFQ7s.js";import"./index-0Bc8dhXK.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-XJXasRbC.js";import"./index-B02fm4KZ.js";import"./fillDefinitions-CSdVM3up.js";import"./CartesianChart-DK-tcUlS.js";import"./chartDataContext-yLVUs2bk.js";import"./CategoricalChart-DVUOXdIR.js";import"./dataEntryStyles-BFeqIjQc.js";import"./Rectangle-aRGgLDXT.js";import"./useAnimationId-B2oCr5Qy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DaU8--Ze.js";import"./tooltipContext-DZa_JZP_.js";import"./ErrorBarContext-CCkw_6EW.js";import"./activeStyles-BVvUOYuU.js";import"./SetGraphicalItem-Bbh3b_3I.js";import"./getZIndexFromUnknown-CpoRU-1Y.js";import"./useEffectiveDataKey-DYs2_4b0.js";import"./useZoomAwareAnimation-CNxSXd8z.js";import"./omit-B1Il0o79.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-9bhvLjQp.js";import"./Curve-CL6wIYOU.js";import"./step-C2F3ur13.js";import"./path-BBMZd4YL.js";import"./ActivePoints-TTVZuTbR.js";import"./Dot-CmgMFv9-.js";import"./Symbols-BkfLL8Fj.js";import"./symbol-DinY8aEz.js";import"./getUniqPayload-CckZmknc.js";import"./uniqBy-G6Nlzo7j.js";import"./iteratee-Bgf9h9uz.js";import"./Cross-KPXCW_85.js";import"./Sector-D4mUNyxh.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
