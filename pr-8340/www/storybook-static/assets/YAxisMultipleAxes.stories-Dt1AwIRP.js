import{R as t}from"./iframe-BKNwyRz1.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-D5bwNxR9.js";import{R as l}from"./zIndexSlice-DBCEuj4g.js";import{C as x}from"./ComposedChart-GvOhY8Xn.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DOdHtTLl.js";import{L as a}from"./Line-BzXPrwkp.js";import{X as c}from"./XAxis-BskcsgPv.js";import{T as g}from"./Tooltip-0bcjbBNo.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BqXEabyw.js";import"./get-CjriyByo.js";import"./Label-C5AhTAAW.js";import"./Text-BXkIwJg5.js";import"./ZIndexLayer-CX6LPgwO.js";import"./index-D55xDFRp.js";import"./index-CTS12npi.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C2gMbriF.js";import"./redux-toolkit.esm-BjF9AVep.js";import"./axisSelectors-p6opHVsf.js";import"./diverging-7jLS-yAQ.js";import"./CartesianAxis-ADf9ujB2.js";import"./Layer-S0rO_c0F.js";import"./types-BBIyyuW7.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-DFXPQfOi.js";import"./index-Bwn5-ZKK.js";import"./index-nC1g_A_K.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CYXZ2H5A.js";import"./index-NhLAgtPO.js";import"./fillDefinitions-BqF_cGSG.js";import"./CartesianChart-Dd4SZbBn.js";import"./chartDataContext-hGfXx8ib.js";import"./CategoricalChart-DM_u-VM6.js";import"./dataEntryStyles-B96qHywY.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CaWExaGP.js";import"./useAnimationId-BKnbz0bc.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-Df3neebv.js";import"./tooltipContext-dNBHpW6M.js";import"./ErrorBarContext-D4GAo7aT.js";import"./activeStyles-IvZPkK2U.js";import"./SetGraphicalItem-DJ0CX63a.js";import"./getZIndexFromUnknown-D9_RlS-A.js";import"./useEffectiveDataKey-C52Ip2_p.js";import"./omit-IMUx4mSu.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-ZQyRHtzo.js";import"./Curve-Bq8sKjt8.js";import"./step-BRyEjh7S.js";import"./path-BBMZd4YL.js";import"./ActivePoints-Bm0t3xLm.js";import"./Dot-DnA2uoor.js";import"./Symbols-Dh3uD-g1.js";import"./symbol-DHsdVpe-.js";import"./getUniqPayload-B6IEktG1.js";import"./uniqBy-BuWqSx17.js";import"./iteratee-CJd6089Q.js";import"./Cross-DOi9ATLU.js";import"./Sector-BcomQzsW.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
