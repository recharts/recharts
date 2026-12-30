import{R as t}from"./iframe-BOgrKW5Q.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-BzUeWmpd.js";import{R as l}from"./zIndexSlice-N-oPoeNZ.js";import{C as x}from"./ComposedChart-i3LbACFF.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-BmDEZZJO.js";import{L as a}from"./Line-C8zxo-20.js";import{X as c}from"./XAxis-o6839kPS.js";import{T as g}from"./Tooltip-D62V6QjA.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DVCZnWan.js";import"./get-DkFe6FfX.js";import"./Label-ZOiKSlo9.js";import"./Text-COKSbBC_.js";import"./ZIndexLayer-DCJsbedZ.js";import"./index-XSkX4Yj2.js";import"./index-DKx_APnN.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-BgZW9aeI.js";import"./redux-toolkit.esm-CTktEFp1.js";import"./zoomAnimationRegistry-DRGGD9rM.js";import"./renderedTicksSlice-BoqtLKAw.js";import"./index-0ltH5LyG.js";import"./index-Cw9OG3lg.js";import"./axisSelectors-BFmNbKJY.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-CqVCdZCJ.js";import"./tags-1ets24TJ.js";import"./Layer-BFpkFV5I.js";import"./types-rP7hHPvr.js";import"./getTicks-Dfin1B7i.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-CnSFajFd.js";import"./index-C9EcvdRa.js";import"./fillDefinitions-DT1SChyW.js";import"./CartesianChart-CbboiLLj.js";import"./chartDataContext-bkxFiatM.js";import"./CategoricalChart-J0fhAPcX.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-C3ahbrUu.js";import"./Rectangle-BPZPyJr1.js";import"./useAnimationId-CuI9Z06o.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DlEKdpbD.js";import"./tooltipContext-BtwNf4Lq.js";import"./ErrorBarContext-CZgyr63N.js";import"./activeRowSelectors-BaBNZsP6.js";import"./activeStyles-Dh7LcX-f.js";import"./SetGraphicalItem-B6Ri83-C.js";import"./getZIndexFromUnknown-DpgFoekF.js";import"./useEffectiveDataKey-BoBGmrY1.js";import"./Curve-Ds_nUvSD.js";import"./step-CvsdZLjh.js";import"./path-BBMZd4YL.js";import"./ActivePoints-B0DhrKPn.js";import"./Dot-DmpNYjZm.js";import"./Symbols-DMrG4Zj5.js";import"./symbol-qOx40dOA.js";import"./useIsDotOffScreen-q_ODjY5w.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BoztqNp5.js";import"./Sector-C0yt0ZfW.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
