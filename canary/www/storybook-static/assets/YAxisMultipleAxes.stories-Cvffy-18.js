import{R as t}from"./iframe-JM72F1Sa.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-E9cMDzmW.js";import{R as l}from"./zIndexSlice-B9GomPeq.js";import{C as x}from"./ComposedChart-BGxbValX.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B-7MYT-c.js";import{L as a}from"./Line-Ggldaya3.js";import{X as c}from"./XAxis-CJlrnCfv.js";import{T as g}from"./Tooltip-cHv8uB9s.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-DLkgwWUp.js";import"./get-DkFe6FfX.js";import"./Label-Dz5CpRWf.js";import"./Text-B2IPzFVf.js";import"./ZIndexLayer-DyZBrmW-.js";import"./index-DpywHXEf.js";import"./index-BXSvCEQ0.js";import"./PolarUtils-CTnnDHZv.js";import"./viewport-DhOfJVBU.js";import"./redux-toolkit.esm-CyNCZEXq.js";import"./zoomAnimationRegistry-Quynuvzz.js";import"./renderedTicksSlice-oayBxs1M.js";import"./index-Bbp20cez.js";import"./index-DjHkISQa.js";import"./axisSelectors-BruZzWIN.js";import"./diverging-Dlnc71xB.js";import"./CartesianAxis-DS4gOFSz.js";import"./tags-1ets24TJ.js";import"./Layer-BSz83lEY.js";import"./types-BleA0igh.js";import"./getTicks-JOIZ3cNE.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./RechartsWrapper-BoH10ey3.js";import"./index-D5xuqwQA.js";import"./fillDefinitions-Dyvj0SXi.js";import"./CartesianChart-COuM1E7f.js";import"./chartDataContext-CZcPGBe6.js";import"./CategoricalChart-BPAtCmB_.js";import"./once-Cymp7K-m.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DFqv3yfa.js";import"./Rectangle-Ccnhz6G8.js";import"./useAnimationId-CpEyv01l.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-DuFMB3Ch.js";import"./tooltipContext-BcE4Cimv.js";import"./ErrorBarContext-hT3hp6yE.js";import"./activeRowSelectors-DvqaHZPA.js";import"./activeStyles-B77PHig1.js";import"./SetGraphicalItem-Cl7-hTzy.js";import"./getZIndexFromUnknown-8Xwn62K2.js";import"./useEffectiveDataKey-BySj-hrB.js";import"./Curve-DTB3-UvZ.js";import"./step-CU6g2b6k.js";import"./path-BBMZd4YL.js";import"./ActivePoints-BP66RvmH.js";import"./Dot-tW8yIF8B.js";import"./Symbols-DFJ-zIEU.js";import"./symbol-BmUZlZTm.js";import"./useIsDotOffScreen-CUN1Sm1D.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-BS9UCocP.js";import"./Sector-BhYcpKQH.js";const Lt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
