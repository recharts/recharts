import{R as t}from"./iframe-LefvSoNK.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-An5689he.js";import{R as l}from"./zIndexSlice-C_nK-t-C.js";import{C as x}from"./ComposedChart-CNDUhNQ4.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-bSqH8CW7.js";import{L as a}from"./Line-B0Z53wbe.js";import{X as c}from"./XAxis-BGv9sX39.js";import{T as g}from"./Tooltip-BObCk_AD.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CO2rA0Bu.js";import"./get-DkFe6FfX.js";import"./Label-D-zbDj6P.js";import"./Text-D34iMlhp.js";import"./ZIndexLayer-Cy8qgqE6.js";import"./index-DCkvlVgU.js";import"./index-do7iuxFW.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DVImMmtM.js";import"./redux-toolkit.esm-KZUeoIG1.js";import"./axisSelectors-vQPYgHzB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B9dX2m2I.js";import"./tags-1ets24TJ.js";import"./Layer-DDBMmhLz.js";import"./types-BFpcLIL8.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dyv2GNu5.js";import"./index-CsH8D5PT.js";import"./index-B6XZGW2C.js";import"./RechartsWrapper-CevNS88N.js";import"./index-DuKIsmWz.js";import"./fillDefinitions-CuZEFoTO.js";import"./CartesianChart-DQq12C2v.js";import"./chartDataContext-DuOm4-xz.js";import"./CategoricalChart-BG0d4-ob.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C-Mh4Ty5.js";import"./Rectangle-CcmkGtge.js";import"./useAnimationId-B6I_vXTZ.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-7gVRKNFL.js";import"./tooltipContext-CPKbOfnz.js";import"./ErrorBarContext-CVtOHtty.js";import"./activeStyles-Dnwcirbi.js";import"./SetGraphicalItem-2drze97E.js";import"./getZIndexFromUnknown-BnBBsTz2.js";import"./useEffectiveDataKey-DO6sx1G0.js";import"./useIsDotOffScreen-JLUSIHcy.js";import"./Curve-Dm0zhW14.js";import"./step-DkfNORXU.js";import"./path-BBMZd4YL.js";import"./ActivePoints-FLTZ4FzJ.js";import"./Dot-Cwpfs0Z5.js";import"./Symbols-idX9kwTQ.js";import"./symbol-BMwC5gHz.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTJ6-2Mh.js";import"./Sector-BIie8p5N.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
