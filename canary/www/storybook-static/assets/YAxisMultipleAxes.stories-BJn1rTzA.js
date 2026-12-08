import{R as t}from"./iframe-DHWBvlXi.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-CLpqgkh2.js";import{R as l}from"./zIndexSlice-BcGk3Fc4.js";import{C as x}from"./ComposedChart-DAaqcA2r.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-CiVCkIvQ.js";import{L as a}from"./Line-DuOF1Lqr.js";import{X as c}from"./XAxis-B3HgEWrK.js";import{T as g}from"./Tooltip-CreOin4X.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-Bqqk4yoz.js";import"./get-cmkoey9f.js";import"./Label-Ce3j4fvX.js";import"./Text-BlFB4WQf.js";import"./ZIndexLayer--aAicxP1.js";import"./index-DBEH4e3K.js";import"./index-BMhYwxbm.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-BI5UiJ8r.js";import"./redux-toolkit.esm-B-q2SgOJ.js";import"./axisSelectors-BBOtORug.js";import"./diverging-B6iGtTLG.js";import"./CartesianAxis-DceEC92R.js";import"./Layer-C0o-r4cQ.js";import"./types-D3yZF-f4.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-Dz8vjfaZ.js";import"./index-fcwDqutU.js";import"./index-HTPsjNQo.js";import"./RechartsWrapper-XmiohhEx.js";import"./index-BakEhIlh.js";import"./fillDefinitions-DKQklaKS.js";import"./CartesianChart-Dolvc4yk.js";import"./chartDataContext-BgXFJGzY.js";import"./CategoricalChart-DqpgQ3rE.js";import"./dataEntryStyles-DeeYz7o-.js";import"./Rectangle-CfIe1NCb.js";import"./useAnimationId-BJhcgvzm.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-CPGmVZf5.js";import"./tooltipContext-CuIDEWVf.js";import"./ErrorBarContext-u6mCNPCf.js";import"./activeStyles-Dvi_WpPF.js";import"./SetGraphicalItem-DbLQWiWM.js";import"./getZIndexFromUnknown-DHK7FSF7.js";import"./useEffectiveDataKey-CpI260r0.js";import"./useZoomAwareAnimation-DFB_N62P.js";import"./omit-DVHN0DGW.js";import"./isArguments-De_-EqMc.js";import"./getRadiusAndStrokeWidthFromDot-cjkR2GPc.js";import"./Curve-DW3j8fJg.js";import"./step-CeNzJbxg.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CWemPrK4.js";import"./Dot-DbvtmlZO.js";import"./Symbols-G-X1PO2k.js";import"./symbol-BA_r60ES.js";import"./getUniqPayload-bOGgbKen.js";import"./uniqBy-iplBbYWS.js";import"./iteratee-PsgEQkS4.js";import"./Cross-BL24j2ac.js";import"./Sector-BNAo8k9G.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Rt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Rt as __namedExportsOrder,Mt as default};
