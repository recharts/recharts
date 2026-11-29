import{R as t}from"./iframe-DfSnZvuz.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-DLWMwNMW.js";import{R as l}from"./zIndexSlice-DurhdZTT.js";import{C as x}from"./ComposedChart-BFs9fa_1.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-8N6E3riZ.js";import{L as a}from"./Line-C-Qrs3iR.js";import{X as c}from"./XAxis-OD8l1KYP.js";import{T as g}from"./Tooltip-CFfiyeYL.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Dvw24XjR.js";import"./get-CjriyByo.js";import"./Label-3pb1MKpo.js";import"./Text-BE5iEJF9.js";import"./ZIndexLayer-DtkhB6nX.js";import"./index-BMXxWAp8.js";import"./index-CzLjO5NR.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-C0Yk5CNd.js";import"./redux-toolkit.esm-BieXJFIZ.js";import"./axisSelectors-D5wubfzI.js";import"./diverging-Q01JIjvs.js";import"./CartesianAxis-CBlfC8_C.js";import"./Layer-B-unh7Kl.js";import"./types-Dn5bkPEL.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-VvBzwVKH.js";import"./index-CcJVkiYx.js";import"./index-CGWrVlCd.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-CJ2HrhZ4.js";import"./index-B9mWq4io.js";import"./fillDefinitions-X7OEgOmG.js";import"./CartesianChart-DzAxZRQI.js";import"./chartDataContext-C7yJWCEM.js";import"./CategoricalChart-BCsSt40e.js";import"./dataEntryStyles-Dvfl961h.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-BOspgjqG.js";import"./useAnimationId-7U84hqlj.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-D-aCjSw5.js";import"./tooltipContext-C30DTaY3.js";import"./ErrorBarContext-BhdHzI23.js";import"./activeStyles-CyR7j75i.js";import"./SetGraphicalItem-Bhb7bUO5.js";import"./getZIndexFromUnknown-DlQqD4Wq.js";import"./useEffectiveDataKey-W_yl2y27.js";import"./omit-BeBS2Vpp.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-_TrPRMVh.js";import"./Curve-BO_C5kan.js";import"./step-DVr4hcMm.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CKTK2rKr.js";import"./Dot-DurokvX_.js";import"./Symbols-CYYvGMRm.js";import"./symbol-5uIg1SL5.js";import"./getUniqPayload-BBJdxyrj.js";import"./uniqBy-WG6Jcx-m.js";import"./iteratee-CokmgVZA.js";import"./Cross-DEVvgEMm.js";import"./Sector-BjaWVmPV.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
