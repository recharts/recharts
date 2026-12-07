import{R as t}from"./iframe-DhLkIINr.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CfoZdO_m.js";import{R as l}from"./zIndexSlice-CRW6kUDG.js";import{C as x}from"./ComposedChart-CWjKNkwz.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CyAqNBDi.js";import{L as a}from"./Line-DFR4I82e.js";import{X as c}from"./XAxis-Bhn70JOW.js";import{T as g}from"./Tooltip-DfLnIkpV.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CjZjtw0M.js";import"./get-cmkoey9f.js";import"./Label-C7mlgAOB.js";import"./Text-KIsFrPBE.js";import"./ZIndexLayer-BvkxdUWX.js";import"./index-BE7rigoo.js";import"./index-BkAlU_WQ.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B1ukqLQV.js";import"./redux-toolkit.esm-EWBb2bDZ.js";import"./axisSelectors-DU5b2af2.js";import"./diverging-DwIlL0zZ.js";import"./CartesianAxis-Bh3d9Lh0.js";import"./Layer-D3pC06bl.js";import"./types-W_oE5NIh.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BhMguaYi.js";import"./index-Cuwgaq-N.js";import"./index-CAYdN67n.js";import"./isBuffer-4us00J3R.js";import"./RechartsWrapper-zCb-Z1Mr.js";import"./index-D7D7vWUP.js";import"./fillDefinitions-BxXPVjVn.js";import"./CartesianChart-DXPM1F2A.js";import"./chartDataContext-BzBv3BD9.js";import"./CategoricalChart-CnkE9Cro.js";import"./dataEntryStyles-DqSCvqWn.js";import"./Rectangle-B5uIW9PX.js";import"./useAnimationId-DDNjxJC8.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CYVY1IMT.js";import"./tooltipContext-BOUPASjZ.js";import"./ErrorBarContext-BR-xoyXl.js";import"./activeStyles-BO4zexDH.js";import"./SetGraphicalItem-DlQk46ZF.js";import"./getZIndexFromUnknown-AzNIm1ej.js";import"./useEffectiveDataKey-DIblHjOn.js";import"./useZoomAwareAnimation-Ds8THU3B.js";import"./omit-CvBTvUpH.js";import"./isArguments-D_mRQkS-.js";import"./getRadiusAndStrokeWidthFromDot-BUpvZVf1.js";import"./Curve-CsabU62J.js";import"./step-dnUrcW3G.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BAPC2-77.js";import"./Dot-Bn18WJ_K.js";import"./Symbols-B678ksig.js";import"./symbol-BBIpG_kd.js";import"./getUniqPayload-CydzcjuA.js";import"./uniqBy-D7UN6SaX.js";import"./iteratee-Byg5y730.js";import"./Cross-BNzrs7_g.js";import"./Sector-DlbecqnP.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
