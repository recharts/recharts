import{R as t}from"./iframe-CdmKVKup.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C00Td-HU.js";import{R as l}from"./zIndexSlice-DLK93bH5.js";import{C as x}from"./ComposedChart-DaTvQ1KI.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DT0oVbsH.js";import{L as a}from"./Line-ct4yttus.js";import{X as c}from"./XAxis-C86RG4tW.js";import{T as g}from"./Tooltip-CYEnte6n.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-C7UQS-1N.js";import"./get-DkFe6FfX.js";import"./Label-DI0eTTYm.js";import"./Text-D5yoEbKw.js";import"./ZIndexLayer-XEloFh4Z.js";import"./index-CRTyiZso.js";import"./index-9s2VUEJp.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-Cj8iqi9S.js";import"./redux-toolkit.esm-C_P_-xdl.js";import"./zoomAnimationRegistry-CMcA6lnY.js";import"./index-BjbBbt99.js";import"./axisSelectors-yB8PtqwF.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-DRC3ksf_.js";import"./tags-1ets24TJ.js";import"./Layer-C84dHiFW.js";import"./types-DZtz1KCU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CipqmnIo.js";import"./index-BlxxfzDd.js";import"./RechartsWrapper-BEqP90hR.js";import"./index-DZwvze5b.js";import"./fillDefinitions-BsL3Auiy.js";import"./CartesianChart-BHmVoZli.js";import"./chartDataContext-DKZK1zbk.js";import"./CategoricalChart-BZA1y9vt.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CZVUVQtw.js";import"./Rectangle-CoIXh5lx.js";import"./useAnimationId-DP4tYfQD.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CbZrbTzA.js";import"./tooltipContext-DY8JE5MR.js";import"./ErrorBarContext-ByWxfvwF.js";import"./activeStyles-BpffViCp.js";import"./SetGraphicalItem-BnG5bG0g.js";import"./getZIndexFromUnknown-DVpA2u_0.js";import"./useEffectiveDataKey-bHgcV8N-.js";import"./useIsDotOffScreen-DWyYLhkt.js";import"./Curve-DBhkkVTP.js";import"./step-CMoEx6fJ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-TOxDt25C.js";import"./Dot-Bt9LGwYr.js";import"./Symbols-BgcAJti4.js";import"./symbol-D1uDLqx8.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-B_IAEdZn.js";import"./Sector-Cmg7HEDA.js";const Kt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
