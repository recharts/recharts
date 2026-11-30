import{R as t}from"./iframe-GYZAJCjy.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-EuzV_tlu.js";import{R as l}from"./zIndexSlice-DDeEH65x.js";import{C as x}from"./ComposedChart-Dzgk0B42.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CbPrJwgl.js";import{L as a}from"./Line-DpMTyd3F.js";import{X as c}from"./XAxis-BOeaPG5t.js";import{T as g}from"./Tooltip-BT4Op-yU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Da3htUaD.js";import"./get-CjriyByo.js";import"./Label-BAOm-EDk.js";import"./Text-B2wC1jWO.js";import"./ZIndexLayer-wLN2oukr.js";import"./index-DcFHrK4-.js";import"./index-B5d7QCZw.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DCuEXnVn.js";import"./redux-toolkit.esm-CaqhMuK-.js";import"./axisSelectors-CjIMkMgf.js";import"./diverging-DzZrch9d.js";import"./CartesianAxis-nKuXAsUs.js";import"./Layer-CsDDUWYp.js";import"./types-YCGbzonA.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D2Ai9ffz.js";import"./index-z_xvl1ou.js";import"./index-BaTDhg2E.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-D6F-pKT3.js";import"./index-DMqPkb5S.js";import"./fillDefinitions-DwyPz51y.js";import"./CartesianChart-DEqAeNQg.js";import"./chartDataContext-Do1ABkEB.js";import"./CategoricalChart-C-IKlHWP.js";import"./dataEntryStyles-CsZidin6.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-OOExaagw.js";import"./useAnimationId-qa-11czf.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-fJ-BFUfC.js";import"./tooltipContext-DBcU0rfl.js";import"./ErrorBarContext-xjGj-KaR.js";import"./activeStyles-33gwe_Z5.js";import"./SetGraphicalItem-BPI2-Sl3.js";import"./getZIndexFromUnknown-CXwBNrFh.js";import"./useEffectiveDataKey-C0aDgsIF.js";import"./omit-D1Uca3AC.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-x4QCVNb9.js";import"./Curve-CF-e25er.js";import"./step-BrY0Rjuk.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CC8sfNG-.js";import"./Dot-BmlUX1Vw.js";import"./Symbols-vDOtDcIa.js";import"./symbol-DvcWT2rS.js";import"./getUniqPayload-Bwax-elH.js";import"./uniqBy-8elFJYRH.js";import"./iteratee-BQa7-7xu.js";import"./Cross-BhpovF18.js";import"./Sector-36nYvp1v.js";const Rt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
