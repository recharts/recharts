import{R as t}from"./iframe-DTfEeFto.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-C2Nmyrdm.js";import{R as l}from"./zIndexSlice-Cg58obLu.js";import{C as x}from"./ComposedChart-C7mYLKOG.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-C2xVDadM.js";import{L as a}from"./Line-BYqhErMM.js";import{X as c}from"./XAxis-Cgg5d0C5.js";import{T as g}from"./Tooltip-DO_GMNfl.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DQy8XUn1.js";import"./get-DkFe6FfX.js";import"./Label-BE9uO_KR.js";import"./Text-BbWp-Dz1.js";import"./ZIndexLayer-DxZJWm-z.js";import"./index-CUNUsLQT.js";import"./index-gcdgHaA2.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-O-ppI94m.js";import"./redux-toolkit.esm-CT0s6WDP.js";import"./zoomAnimationRegistry-CbmQW6bh.js";import"./renderedTicksSlice-DWNqa6FP.js";import"./index-BgS77ON4.js";import"./index-Be0hkgwO.js";import"./axisSelectors-9xBTEbUf.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-BhxLPPuz.js";import"./tags-1ets24TJ.js";import"./Layer-Bqy9erto.js";import"./types-BlJhfur3.js";import"./getTicks-TNNrF0sa.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-DYxjjx4V.js";import"./index-BGMOGEBk.js";import"./fillDefinitions-DMeigv86.js";import"./CartesianChart-CRda_dbL.js";import"./chartDataContext-CNX-5YIi.js";import"./CategoricalChart-nQRLx7mo.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DGL1kSzA.js";import"./Rectangle-VVbcYAZO.js";import"./useAnimationId-fW3QnV2t.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-lWO2HS4V.js";import"./tooltipContext-DuYbhi6Y.js";import"./ErrorBarContext-D-YfKugZ.js";import"./activeRowSelectors-CiHxbQBs.js";import"./activeStyles-BpODipD5.js";import"./SetGraphicalItem-Nd5hWh7W.js";import"./getZIndexFromUnknown-DIJ644G1.js";import"./useEffectiveDataKey-CPvKL9u8.js";import"./Curve-BBnenkL0.js";import"./step-Cppt8peE.js";import"./path-BBMZd4YL.js";import"./ActivePoints-CSYsQAt0.js";import"./Dot-B8R0u8bv.js";import"./Symbols-JPxVz4xq.js";import"./symbol-BerARNV5.js";import"./useIsDotOffScreen-DBzrcjho.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DTyHQKDM.js";import"./Sector-CvCMAGSx.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
