import{R as t}from"./iframe-DQOAmXcU.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CB9GEo66.js";import{R as l}from"./zIndexSlice-BHxdG0eD.js";import{C as x}from"./ComposedChart-CdDtI23-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CRwLDMJh.js";import{L as a}from"./Line-Cz38aOy5.js";import{X as c}from"./XAxis-BrWJJEch.js";import{T as g}from"./Tooltip-B3VTeW_H.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-B36aOpjU.js";import"./get-DkFe6FfX.js";import"./Label-D0fHQ6cG.js";import"./Text-Bl7kUhCJ.js";import"./ZIndexLayer-Bdn-CnyY.js";import"./index-Bzs-kuJs.js";import"./index-DCeX_EH2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-pHCjWMvw.js";import"./redux-toolkit.esm-DHi559Pz.js";import"./axisSelectors-BT-_KfjJ.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BD7qqN2e.js";import"./tags-1ets24TJ.js";import"./Layer-BIWco3kD.js";import"./types-BOdBD7e1.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Nls2OtQr.js";import"./index-BRZIKywi.js";import"./index-Bn8UlDe2.js";import"./RechartsWrapper-BEWF1752.js";import"./index-FMe3nULd.js";import"./fillDefinitions-CQt3Rc5G.js";import"./CartesianChart-0sc2YReA.js";import"./chartDataContext-CMgHhmbr.js";import"./CategoricalChart-BuZJy4dw.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-CQC13_2Y.js";import"./Rectangle-D4XI6_r-.js";import"./useAnimationId-D9ahEs-A.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BFGOqC07.js";import"./tooltipContext-CV-2ck8B.js";import"./ErrorBarContext-CsSCJ5oZ.js";import"./activeStyles-DLfxCB_O.js";import"./SetGraphicalItem-DcgUhPHu.js";import"./getZIndexFromUnknown-DKh2heH2.js";import"./useEffectiveDataKey-BOhWbaMf.js";import"./getRadiusAndStrokeWidthFromDot-Bn6FzhqG.js";import"./Curve-DreFIyA4.js";import"./step-BjBnqLFZ.js";import"./path-BBMZd4YL.js";import"./ActivePoints-C8I9oozQ.js";import"./Dot-B0H0K0ZE.js";import"./Symbols-QNsmNUjk.js";import"./symbol-hvNUsktF.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-Cy4wWvCm.js";import"./Sector-Dg4oi0SR.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
