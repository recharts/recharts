import{R as t}from"./iframe-W7Q1ZYjc.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-DnXiRJwp.js";import{R as l}from"./zIndexSlice-BPKllCDM.js";import{C as x}from"./ComposedChart-Ddx4e6xj.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-TK7mpJUm.js";import{L as a}from"./Line-Chx_V6ZP.js";import{X as c}from"./XAxis-BjNFCLW4.js";import{T as g}from"./Tooltip-DaLWf9o1.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DpD7DWIQ.js";import"./get-DkFe6FfX.js";import"./Label-BbUGnVZB.js";import"./Text-CoZd8uzj.js";import"./ZIndexLayer-D-wCqNeV.js";import"./index-DmcpjPkE.js";import"./index-BQ_1GRMT.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-_HKpLUVq.js";import"./redux-toolkit.esm-CXC9j9cf.js";import"./axisSelectors-C9ssCWuX.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CsHp1NDi.js";import"./tags-1ets24TJ.js";import"./Layer-B2133daG.js";import"./types-Cs8LM5L_.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-D1PNXWtt.js";import"./index-B1N6fq36.js";import"./index-B_Mi1lMf.js";import"./RechartsWrapper-BTffVlQR.js";import"./index-TdOVFMM3.js";import"./fillDefinitions-CUtL_5tI.js";import"./CartesianChart-DHaVVeAF.js";import"./chartDataContext-D7TS-6sn.js";import"./CategoricalChart-SAZPNFzC.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-BDKk4g2j.js";import"./Rectangle-C4M_tEuY.js";import"./useAnimationId-PRrp8teP.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-B75YPzyE.js";import"./tooltipContext-Dud8lZ68.js";import"./ErrorBarContext-COWfQXYh.js";import"./activeStyles-BK4Z36F5.js";import"./SetGraphicalItem-unPl77Y9.js";import"./getZIndexFromUnknown-DTgjI3nq.js";import"./useEffectiveDataKey-2ya0bDQr.js";import"./zoomAnimationRegistry-CRMXcc0P.js";import"./Curve-D57RRIEp.js";import"./step-DJUzpM-l.js";import"./path-BBMZd4YL.js";import"./ActivePoints-ita5miH4.js";import"./Dot-DUIgJOjL.js";import"./Symbols-BMdDI-xO.js";import"./symbol-CxRQIs1a.js";import"./useIsDotOffScreen-Dekx5Ray.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DC-4_Esu.js";import"./Sector-C28IiWMF.js";const Mt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
