import{R as t}from"./iframe-CUqUbypN.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-BeusLg1P.js";import{R as l}from"./zIndexSlice-lC-_4PIL.js";import{C as x}from"./ComposedChart-BnnKnLw6.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-DAjgWT0F.js";import{L as a}from"./Line-B96wIR0c.js";import{X as c}from"./XAxis-Bw2ULL2n.js";import{T as g}from"./Tooltip-BnFYaeBZ.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CuxzPoai.js";import"./get-DkFe6FfX.js";import"./Label-B1xfWxoz.js";import"./Text-cDvGv4tx.js";import"./ZIndexLayer-cTNMPcUz.js";import"./index-Be0ChJgE.js";import"./index-CakDLVN9.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-B640eVEr.js";import"./redux-toolkit.esm-CF3XCepy.js";import"./axisSelectors-C1s2Rc9T.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-LEAmvGk9.js";import"./tags-1ets24TJ.js";import"./Layer-8rtJ-vac.js";import"./types-DJz07Q7u.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-C_aymDY6.js";import"./index-C1dbBySf.js";import"./index-BIIjk4Mw.js";import"./RechartsWrapper-DbmU80Rr.js";import"./index-E4o02hlo.js";import"./fillDefinitions-Je4cSJw2.js";import"./CartesianChart-Dxg8urf9.js";import"./chartDataContext-lgh5OIAI.js";import"./CategoricalChart-BWOx6MaM.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-EPaO6kc6.js";import"./Rectangle-NbDRa27_.js";import"./useAnimationId-OKdHl6Hy.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DVsqctSl.js";import"./tooltipContext-DYV9-dMn.js";import"./ErrorBarContext-OyZA6WIG.js";import"./activeStyles-d8E7sJJH.js";import"./SetGraphicalItem-DXjXqKG7.js";import"./getZIndexFromUnknown-KsHLI01N.js";import"./useEffectiveDataKey-DN_0lQoy.js";import"./getRadiusAndStrokeWidthFromDot-KaApuN9v.js";import"./Curve-Bf6uiowJ.js";import"./step-Dn_kUMju.js";import"./path-BBMZd4YL.js";import"./ActivePoints-tR5m9wfN.js";import"./Dot-DExCjN5E.js";import"./Symbols-B0jEdaU4.js";import"./symbol-CAG0Lum6.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DGpJYZcC.js";import"./Sector-BWffoILV.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
