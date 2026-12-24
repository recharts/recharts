import{R as t}from"./iframe-DuGtMXo8.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BJvltq4_.js";import{R as l}from"./zIndexSlice-7YlMwvJ_.js";import{C as x}from"./ComposedChart-Dl8Aculc.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CktNb7K_.js";import{L as a}from"./Line-xAI0Ij0q.js";import{X as c}from"./XAxis-DgezNN4C.js";import{T as g}from"./Tooltip-B0QD4Pi0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bc9ZY2UG.js";import"./get-DkFe6FfX.js";import"./Label-DFYFvgCA.js";import"./Text-Cx-gqgg0.js";import"./ZIndexLayer-D_u4lgi8.js";import"./index-DRPugDud.js";import"./index-D0pVnLPm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_2f1joXy.js";import"./redux-toolkit.esm-27tDgvDs.js";import"./axisSelectors-EvKyCabM.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-B0ausRGB.js";import"./tags-1ets24TJ.js";import"./Layer-Bc4rQnea.js";import"./types-B2WQ77Fl.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CY4mB3sa.js";import"./index-DLeuxAqO.js";import"./index-Bo72gMnF.js";import"./RechartsWrapper-BJBUEv6C.js";import"./index-Dl9HgCjp.js";import"./fillDefinitions-BQ5RDFc9.js";import"./CartesianChart-CwuBP1_E.js";import"./chartDataContext-COiWtvxX.js";import"./CategoricalChart-D_2iADmF.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-i_TLo9ST.js";import"./Rectangle-CNEk9a82.js";import"./useAnimationId-lnGfYU21.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-lB23GbPH.js";import"./tooltipContext-C1S2cOM6.js";import"./ErrorBarContext-cwLCBHom.js";import"./activeStyles-BhY1i0AX.js";import"./SetGraphicalItem-8nGItig0.js";import"./getZIndexFromUnknown-gakams-9.js";import"./useEffectiveDataKey-DUbqpPFJ.js";import"./useIsDotOffScreen-LoAIFQGy.js";import"./Curve-BRfEAaRI.js";import"./step-ByUCruET.js";import"./path-BBMZd4YL.js";import"./ActivePoints-D7H6U2N7.js";import"./Dot-BuHKRqKT.js";import"./Symbols-DcQq37iA.js";import"./symbol-E3fprlUo.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-D6qf6Nl0.js";import"./Sector-D27s-ums.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
