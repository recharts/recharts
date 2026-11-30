import{R as t}from"./iframe-De6ixBlQ.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-I2w3cHIn.js";import{Y as r}from"./YAxis-C6sHfNvN.js";import{R as l}from"./zIndexSlice-CPUpv7mz.js";import{C as x}from"./ComposedChart-Cr-HCLym.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-D0cndDdM.js";import{L as a}from"./Line-CvdyVzUR.js";import{X as c}from"./XAxis-CuocypRp.js";import{T as g}from"./Tooltip-B-3VXZHB.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-CxtH85yf.js";import"./get-CjriyByo.js";import"./Label-CR2EuxdA.js";import"./Text-BNoMOoec.js";import"./ZIndexLayer-B70XrTLG.js";import"./index-a7LkD3TA.js";import"./index-COXk3YXK.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DKVk6D_7.js";import"./redux-toolkit.esm-C6GANHpM.js";import"./axisSelectors-CIJ_M7Ag.js";import"./diverging-tr8OMB99.js";import"./CartesianAxis-D3BxLFpk.js";import"./Layer-CXOHQknq.js";import"./types-7n56HYB-.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-B1QMItVY.js";import"./index-ClmbjtjF.js";import"./index-Ckzvqs9s.js";import"./isBuffer-AZzsDYE7.js";import"./RechartsWrapper-BGaVVsOx.js";import"./index-BEwZwLoB.js";import"./fillDefinitions-CeYlGS3E.js";import"./CartesianChart-BSKbGFvw.js";import"./chartDataContext-Cks4JwNB.js";import"./CategoricalChart-IrJt1uCU.js";import"./dataEntryStyles-D6fFmwbe.js";import"./tiny-invariant-CopsF_GD.js";import"./Rectangle-CS-BDfMF.js";import"./useAnimationId-CacLCVJo.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-BbzGabfA.js";import"./tooltipContext-CEoI78TW.js";import"./ErrorBarContext-f7iQY3YH.js";import"./activeStyles-CWYsPoZO.js";import"./SetGraphicalItem-CZKnDe4J.js";import"./getZIndexFromUnknown-JgnbhPw2.js";import"./useEffectiveDataKey-Det62Cri.js";import"./useZoomAwareAnimation-BUEC4QAa.js";import"./omit-CrSt71_6.js";import"./isArguments-yB-y1yaH.js";import"./getRadiusAndStrokeWidthFromDot-BsvLm7xT.js";import"./Curve-WaAczhUF.js";import"./step-V-WsPLN1.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BgPGY9lH.js";import"./Dot-DvGQ7gao.js";import"./Symbols-kEG3Znr-.js";import"./symbol-CIjqThw7.js";import"./getUniqPayload-7k8_NsA6.js";import"./uniqBy-DbYN9fc3.js";import"./iteratee-DBHIDl8b.js";import"./Cross-UsTqut-V.js";import"./Sector-B_bZzfku.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
      {x,y,z}AxisId on the corresponding graphical element`)),args:d(p)},Tt=["WithLeftAndRightAxes"];var n,m,s;e.parameters={...e.parameters,docs:{...(n=e.parameters)==null?void 0:n.docs,source:{originalSource:`{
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
}`,...(s=(m=e.parameters)==null?void 0:m.docs)==null?void 0:s.source}}};export{e as WithLeftAndRightAxes,Tt as __namedExportsOrder,Lt as default};
