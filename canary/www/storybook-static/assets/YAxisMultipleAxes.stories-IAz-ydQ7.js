import{R as t}from"./iframe-DfbO148v.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-FnSKNyz2.js";import{R as l}from"./zIndexSlice-Be8bztv6.js";import{C as x}from"./ComposedChart-qKcpe_nX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-T9i2zV6t.js";import{L as a}from"./Line--tjzUAEq.js";import{X as c}from"./XAxis-BGS0Ca2Y.js";import{T as g}from"./Tooltip-BpKew4I0.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-xrRSvNv1.js";import"./get-DkFe6FfX.js";import"./Label-iwTK87Oa.js";import"./Text-Dv5xaDFT.js";import"./ZIndexLayer-hxKWzcw1.js";import"./index-Di8UUcoH.js";import"./index-CWji_-e3.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-sjsRmpZN.js";import"./redux-toolkit.esm-CsQ8XBsT.js";import"./axisSelectors-5-MbwJRB.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-E0fusCD6.js";import"./tags-1ets24TJ.js";import"./Layer-BgBWu4R5.js";import"./types-CPgAojsE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-De6RELiH.js";import"./index-DnK9eoTi.js";import"./index-CbxK10Jv.js";import"./RechartsWrapper-Dms_V5xQ.js";import"./index-C0FYOYbw.js";import"./fillDefinitions-DobFKkX8.js";import"./CartesianChart-CObfmCtS.js";import"./chartDataContext-DUOx4IXX.js";import"./CategoricalChart-PLgljICc.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BoorSRio.js";import"./Rectangle-BGre-N5x.js";import"./useAnimationId-DiylEWMe.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DCiSqHHc.js";import"./tooltipContext-C9QeY5WQ.js";import"./ErrorBarContext-Bwj9cmHb.js";import"./activeStyles-jSuhu9Ax.js";import"./SetGraphicalItem-BTSp1Y3M.js";import"./getZIndexFromUnknown-BOLQZIzZ.js";import"./useEffectiveDataKey-C_-xsegT.js";import"./getRadiusAndStrokeWidthFromDot-EQsxKKW-.js";import"./Curve-BA3dSXfO.js";import"./step-BMikMe-l.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B0IGUsi4.js";import"./Dot-DcXloCNl.js";import"./Symbols-BV_oYieA.js";import"./symbol-CH3sH93J.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DmQI82C0.js";import"./Sector-4s4cFmBp.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
