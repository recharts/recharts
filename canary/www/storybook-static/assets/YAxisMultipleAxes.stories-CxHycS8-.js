import{R as t}from"./iframe-BJqYs9KD.js";import{g as d}from"./utils-ePvtT4un.js";import{Y as p}from"./YAxisArgs-DZifQSAg.js";import{Y as r}from"./YAxis-D3Y-h_kt.js";import{R as l}from"./zIndexSlice-Cfc5DjQx.js";import{C as x}from"./ComposedChart-CGefXOx-.js";import{p as A}from"./Page-Cj8EiXz7.js";import{B as o}from"./Bar-B6qEnein.js";import{L as a}from"./Line-BNvFHAVL.js";import{X as c}from"./XAxis-D0itBAqf.js";import{T as g}from"./Tooltip-BW55Jaix.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-rMU6JGvK.js";import"./get-DkFe6FfX.js";import"./Label-vQls_-Wo.js";import"./Text-4_p9qnSa.js";import"./ZIndexLayer-BzGo66fh.js";import"./index-DxINvD8Q.js";import"./index-C4unXbZ2.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-CzO4HLr6.js";import"./redux-toolkit.esm-BhKY8ifX.js";import"./axisSelectors-8V0jxBjE.js";import"./diverging-DjXyNMUD.js";import"./CartesianAxis-BuSng7Ss.js";import"./tags-1ets24TJ.js";import"./Layer-C5oO7W6I.js";import"./types-DDowzU7b.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-BS9P47a8.js";import"./index-DJ0TDKfF.js";import"./index-CHuzT07H.js";import"./RechartsWrapper-C2_7wUKT.js";import"./index-BM7A8Uwf.js";import"./fillDefinitions-BBAU9Rs0.js";import"./CartesianChart-S_VePw7G.js";import"./chartDataContext-B1hGBz76.js";import"./CategoricalChart-BRk9L581.js";import"./omit-BqXgNNTz.js";import"./dataEntryStyles-DTdnSlQ7.js";import"./Rectangle-sjzzaa_5.js";import"./useAnimationId-COfsNFIs.js";import"./util-Dxo8gN5i.js";import"./ActiveShapeUtils-ClRiZmpf.js";import"./tooltipContext-BDNuGB3W.js";import"./ErrorBarContext-CYD_mVFV.js";import"./activeStyles-CNJm9eGL.js";import"./SetGraphicalItem-BI4RdWLq.js";import"./getZIndexFromUnknown-DFVHB3ts.js";import"./useEffectiveDataKey-CIxwXC8v.js";import"./getMaxDotSize-B8dHGiPP.js";import"./Curve-DfcFzxul.js";import"./step-CJjPoMQx.js";import"./path-BBMZd4YL.js";import"./ActivePoints-qQRIdAMy.js";import"./Dot-pYlUfqDL.js";import"./Symbols-DL8JQhnV.js";import"./symbol-DnMLwxgq.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-DGF7CqFb.js";import"./Sector-Nd6uHPra.js";const vt={component:r,argTypes:p,title:"Examples/cartesian/YAxis/WithLeftAndRightAxes"},e={render:i=>t.createElement("article",{style:{display:"flex",flexDirection:"column"}},t.createElement("div",{style:{width:"100%"}},t.createElement(l,{width:"100%",height:500},t.createElement(x,{data:A},t.createElement(o,{dataKey:"pv",fill:"red",yAxisId:"right"}),t.createElement(o,{dataKey:"uv",fill:"red",yAxisId:"right-mirror"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left"}),t.createElement(a,{dataKey:"amt",fill:"green",yAxisId:"left-mirror"}),t.createElement(c,{padding:{left:50,right:50},dataKey:"name",scale:"band"}),t.createElement(r,{...i,yAxisId:"left",orientation:"left",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"left-mirror",orientation:"left",mirror:!0,tickCount:8}),t.createElement(r,{...i,yAxisId:"right",orientation:"right",domain:["dataMin-20","dataMax"]}),t.createElement(r,{...i,yAxisId:"right-mirror",orientation:"right",mirror:!0,tickCount:20}),t.createElement(g,null)))),t.createElement("h4",null,`When an AxisId is specified on all provided axes of one type (XAxis, YAxis, ZAxis), recharts requires a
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
