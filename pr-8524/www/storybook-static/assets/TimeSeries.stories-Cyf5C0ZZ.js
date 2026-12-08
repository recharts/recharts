import{R as e}from"./iframe-ieYBWTn6.js";import{t as m}from"./Time-CZh6Vidc.js";import{X as s}from"./XAxis-DDZAAiAX.js";import{R as h}from"./zIndexSlice-pqhXpRLi.js";import{C as g}from"./ComposedChart-BTbKSRWG.js";import{L as x}from"./Line-CVeovP5l.js";import{t as T,s as A,a as C,b as E,c as M,d as b,e as w,f as D,g as r}from"./diverging-DjXyNMUD.js";import{T as V}from"./Tooltip-BqfY46AU.js";import"./preload-helper-Dp1pzeXC.js";import"./resolveDefaultProps-BCmnxFMc.js";import"./get-DleaNqK5.js";import"./CartesianAxis-CFOhqtP9.js";import"./Layer-D314bt9I.js";import"./Text-CpKDO70S.js";import"./ZIndexLayer-DIeNs9T1.js";import"./index-A8M7zU8Q.js";import"./index-ByBvgXaf.js";import"./Label-CaXWeTAD.js";import"./PolarUtils-CTnnDHZv.js";import"./polarAxisSelectors-DutgliCu.js";import"./redux-toolkit.esm-CHCdqMSX.js";import"./types-BbIMOpzU.js";import"./getClassNameFromUnknown-Jg1grEQN.js";import"./renderedTicksSlice-CXsOVUZ5.js";import"./index-DEYZTl1e.js";import"./index-CboyX24T.js";import"./tags-DEgQpUev.js";import"./axisSelectors-8_m_deUC.js";import"./RechartsWrapper-DbX1ILWm.js";import"./index-hiAskVMN.js";import"./fillDefinitions-B0Rbvc-a.js";import"./CartesianChart-DPlMYqeS.js";import"./chartDataContext-6dY60kkl.js";import"./CategoricalChart-D_oCqT60.js";import"./getRadiusAndStrokeWidthFromDot-DXka_Cwe.js";import"./Curve-B5D59iUy.js";import"./step-D7BnBMK1.js";import"./path-BBMZd4YL.js";import"./useZoomAwareAnimation-CePj-01b.js";import"./useAnimationId-StBRDMOK.js";import"./dataEntryStyles-Dx0xFJWQ.js";import"./ActivePoints-CzfFGlPJ.js";import"./Dot-C04efP18.js";import"./activeStyles-CT3cOusV.js";import"./Symbols-CnQNREmm.js";import"./symbol-tp9ePVaP.js";import"./ErrorBarContext-Cd0fniwX.js";import"./SetGraphicalItem-CEn_gzGV.js";import"./ActiveShapeUtils-DLAsND50.js";import"./useEffectiveDataKey-B9nV70rL.js";import"./getUniqPayload-Cp6Jdj9a.js";import"./uniqBy-DEckz2wg.js";import"./Cross-TzAlvn0s.js";import"./Rectangle-DLdCQozY.js";import"./util-Dxo8gN5i.js";import"./Sector-C3SJEkP6.js";const It={component:s},S={render:t=>e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,domain:["auto","auto"]}),e.createElement(x,{dataKey:"y"}))),args:{data:m}},i={...S,parameters:{controls:{include:["type","scale","domain","data"]}},argTypes:{scale:{options:[void 0,"auto","ordinal","time","point","linear"],control:{type:"radio"}},type:{options:[void 0,"category","number"],control:{type:"radio"}}}},k=r(".%L"),O=r(":%S"),K=r("%I:%M"),R=r("%I %p"),F=r("%a %d"),L=r("%b %d"),W=r("%B"),X=r("%Y");function B(t){return A(t)<t?k(t):C(t)<t?O(t):E(t)<t?K(t):M(t)<t?R(t):b(t)<t?w(t)<t?F(t):L(t):D(t)<t?W(t):X(t)}const a={...S,render:t=>{const p=t.data.map(o=>o.x).map(o=>o.valueOf()),n=T().domain([Math.min(...p),Math.max(...p)]).nice(),v={domain:n.domain().map(o=>o.valueOf()),scale:n,type:"number",ticks:n.ticks(5).map(o=>o.valueOf()),tickFormatter:B};return e.createElement(h,{width:"100%",height:400},e.createElement(g,{data:m,margin:{top:20,right:20,bottom:20,left:20}},e.createElement(s,{dataKey:"x",...t,...v}),e.createElement(x,{dataKey:"y"}),e.createElement(V,null)))},parameters:{controls:{include:["data"]}}},qt=["DefaultBehaviour","WithD3Scale"];var c,l,u;i.parameters={...i.parameters,docs:{...(c=i.parameters)==null?void 0:c.docs,source:{originalSource:`{
  ...StoryTemplate,
  parameters: {
    controls: {
      include: ['type', 'scale', 'domain', 'data']
    }
  },
  argTypes: {
    scale: {
      options: [undefined, 'auto', 'ordinal', 'time', 'point', 'linear'],
      control: {
        type: 'radio'
      }
    },
    type: {
      options: [undefined, 'category', 'number'],
      control: {
        type: 'radio'
      }
    }
  }
}`,...(u=(l=i.parameters)==null?void 0:l.docs)==null?void 0:u.source}}};var d,f,y;a.parameters={...a.parameters,docs:{...(d=a.parameters)==null?void 0:d.docs,source:{originalSource:`{
  ...StoryTemplate,
  render: (args: Args) => {
    const timeValues = args.data.map(row => row.x);
    // The d3 scaleTime domain requires numeric values
    const numericValues = timeValues.map(time => time.valueOf());
    // With .nice() we extend the domain nicely.
    const timeScale = scaleTime().domain([Math.min(...numericValues), Math.max(...numericValues)]).nice();
    const xAxisArgs: XAxisProps = {
      domain: timeScale.domain().map(date => date.valueOf()),
      // @ts-expect-error we need to wrap the d3 scales in unified interface
      scale: timeScale,
      type: 'number',
      ticks: timeScale.ticks(5).map(date => date.valueOf()),
      tickFormatter: multiFormat
    };
    return <ResponsiveContainer width="100%" height={400}>
        <ComposedChart data={timeData} margin={{
        top: 20,
        right: 20,
        bottom: 20,
        left: 20
      }}>
          <XAxis dataKey="x" {...args} {...xAxisArgs} />
          <Line dataKey="y" />
          <Tooltip />
        </ComposedChart>
      </ResponsiveContainer>;
  },
  parameters: {
    controls: {
      include: ['data']
    }
  }
}`,...(y=(f=a.parameters)==null?void 0:f.docs)==null?void 0:y.source}}};export{i as DefaultBehaviour,a as WithD3Scale,qt as __namedExportsOrder,It as default};
