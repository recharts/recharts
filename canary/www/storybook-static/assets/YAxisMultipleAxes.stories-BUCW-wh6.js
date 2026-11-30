import{R as t}from"./iframe-CRVzBHIe.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D8BAYk9w.js";import{R as l}from"./zIndexSlice-DYV5QE0E.js";import{C as x}from"./ComposedChart-BEYJ9xwK.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-Keo0Z4Q_.js";import{L as a}from"./Line-BF_q-1c9.js";import{X as c}from"./XAxis-Dqj6BWpc.js";import{T as g}from"./Tooltip-CBXudmFh.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Co53MPaT.js";import"./get-CjriyByo.js";import"./Label-Mi0dpLkI.js";import"./Text-DE-pSbUC.js";import"./ZIndexLayer-ZKIw38Jh.js";import"./index-BlrGY79x.js";import"./index-Do4luDP2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-b45e8n48.js";import"./redux-toolkit.esm-BcjMS105.js";import"./axisSelectors-CjgwW6n_.js";import"./diverging-CkB1qrzk.js";import"./CartesianAxis-DYHaeUos.js";import"./Layer-rlRP3_wE.js";import"./types-eRWEAc-i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-p328axix.js";import"./index-CwtZ9VWt.js";import"./index-Bdu0HKMr.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-dSfXBTip.js";import"./index-7KCWF8db.js";import"./fillDefinitions-BK060FQf.js";import"./CartesianChart-Ckv4jqoR.js";import"./chartDataContext-BCoYy4AC.js";import"./CategoricalChart-q8FG1kgl.js";import"./dataEntryStyles-CzZb3Rgb.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-7BQeYa5M.js";import"./useAnimationId-BHht8feP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DUvmWm-n.js";import"./tooltipContext-BV2Nuljb.js";import"./ErrorBarContext-CFrU88TG.js";import"./activeStyles-BeiT-ThU.js";import"./SetGraphicalItem-2-IyUkBS.js";import"./getZIndexFromUnknown-BIyepzj7.js";import"./useEffectiveDataKey-DM4THRn0.js";import"./omit-Fk_U1la5.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BXgjnFOw.js";import"./Curve-DFS1Lp1r.js";import"./step-C3J_itjJ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BJhASpgC.js";import"./Dot-Tu9zuQuN.js";import"./Symbols-HA8-aPzu.js";import"./symbol-DTg4GWSM.js";import"./getUniqPayload-CpnlQU_a.js";import"./uniqBy-DLzmFNob.js";import"./iteratee-Bhd00t-_.js";import"./Cross-DHibdbAB.js";import"./Sector-D_wdJsgB.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
